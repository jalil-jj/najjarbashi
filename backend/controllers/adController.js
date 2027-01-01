
const Ad = require("../models/Ad");
const uploadToArvan = require('../config/arvanUpload');
const mongoose = require("mongoose");

const Customer = require('../models/Customer');

const {
  AD_PRICING,
  FREE_AD_LIMIT,
} = require('../config/adPricing');




const createAd = async (req, res) => {
  try {
    const {
      category,
      woodType,
      condition,
      material,
      brand,
      color,
      design,
      woodSpecies,
      cutType,
      thickness,
      length,
      width,
      toolType,
      model,
      power,
      technicalDetails,
      accessories,
      quantity,
      description,
      price,
      province,
      city,
    } = req.body;

    // دریافت اطلاعات مشتری
    const customer = await Customer.findById(req.customer._id)
      .select('wallet freeAdsUsed');

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: 'کاربر پیدا نشد.',
      });
    }

    // بررسی تعرفه دسته‌بندی
    const adFee = AD_PRICING[category];

    if (adFee === undefined) {
      return res.status(400).json({
        success: false,
        message: 'دسته‌بندی آگهی معتبر نیست.',
      });
    }

    // بررسی سهمیه آگهی رایگان
    const freeAdsUsed = customer.freeAdsUsed || 0;
    const hasFreeAds = freeAdsUsed < FREE_AD_LIMIT;

    // اگر سهمیه رایگان تمام شده، موجودی بررسی شود
    if (!hasFreeAds) {
      const walletBalance = customer.wallet?.balance || 0;

      if (walletBalance < adFee) {
        return res.status(400).json({
          success: false,
          code: 'INSUFFICIENT_BALANCE',
          message: 'موجودی کیف پول برای ثبت این آگهی کافی نیست.',
          requiredAmount: adFee,
          currentBalance: walletBalance,
        });
      }
    }

    // پردازش رنگ فقط برای چوب مصنوعی
    let colorData;

    if (category === 'ARTIFICIAL_WOOD' && color) {
      colorData =
        typeof color === 'string'
          ? JSON.parse(color)
          : color;
    }

    // آپلود تصاویر در آروان
    const images = [];

    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        const imagePath = await uploadToArvan(file);
        images.push(imagePath);
      }
    }

    // ساخت آگهی
    const ad = await Ad.create({
      seller: req.customer._id,

      category,
      woodType,
      condition,

      material,
      brand,
      color: colorData,
      design,

      woodSpecies,
      cutType,

      thickness,
      length,
      width,

      toolType,
      model,
      power,
      technicalDetails,
      accessories,

      quantity,
      description,
      price,

      province,
      city,

      images,
    });

    return res.status(201).json({
      success: true,
      message: 'آگهی با موفقیت ثبت شد.',
      ad,
    });

  } catch (error) {
    console.error('CREATE AD ERROR:', error);

    return res.status(500).json({
      success: false,
      message: 'خطا در ثبت آگهی.',
      error: error.message,
    });
  }
};



// پیدا کردن آگهی‌ها


const findAds = async (req, res) => {
  try {
    const {
      category,
      color,
      design,
      thickness,
      brand,
      material,
      woodSpecies,
      cutType,
      toolType,
      model,
      condition,
      province,
      city,
    } = req.query;

    // بررسی دسته‌بندی
    const allowedCategories = [
      'ARTIFICIAL_WOOD',
      'NATURAL_WOOD',
      'POWER_TOOL',
      'HAND_TOOL',
    ];

    if (!category) {
      return res.status(400).json({
        success: false,
        message: 'انتخاب دسته‌بندی الزامی است',
      });
    }

    if (!allowedCategories.includes(category)) {
      return res.status(400).json({
        success: false,
        message: 'دسته‌بندی معتبر نیست',
      });
    }

    // فیلترهای اصلی
    const filters = {
      category,
      status: 'ACTIVE',
    };

    // وضعیت محصول
    if (condition) {
      if (!['NEW', 'USED'].includes(condition)) {
        return res.status(400).json({
          success: false,
          message: 'وضعیت محصول معتبر نیست',
        });
      }

      filters.condition = condition;
    }

    // موقعیت مکانی
    if (province) {
      filters.province = province.trim();
    }

    if (city) {
      filters.city = city.trim();
    }

    // برند
    if (brand) {
      filters.brand = brand.trim();
    }

    // چوب مصنوعی
    if (category === 'ARTIFICIAL_WOOD') {
      if (!color || !design || !thickness) {
        return res.status(400).json({
          success: false,
          message: 'کد رنگ، طرح و ضخامت الزامی هستند',
        });
      }

      const thicknessNumber = Number(thickness);

      if (
        !Number.isFinite(thicknessNumber) ||
        thicknessNumber <= 0
      ) {
        return res.status(400).json({
          success: false,
          message: 'ضخامت معتبر نیست',
        });
      }

      filters['color.code'] = color.trim();
      filters.design = design.trim();
      filters.thickness = thicknessNumber;

      if (material) {
        filters.material = material.trim();
      }
    }

    // چوب طبیعی
    if (category === 'NATURAL_WOOD') {
      if (woodSpecies) {
        filters.woodSpecies = woodSpecies.trim();
      }

      if (cutType) {
        filters.cutType = cutType.trim();
      }

      if (thickness) {
        const thicknessNumber = Number(thickness);

        if (
          !Number.isFinite(thicknessNumber) ||
          thicknessNumber <= 0
        ) {
          return res.status(400).json({
            success: false,
            message: 'ضخامت معتبر نیست',
          });
        }

        filters.thickness = thicknessNumber;
      }
    }

    // ابزار برقی و دستی
    if (
      category === 'POWER_TOOL' ||
      category === 'HAND_TOOL'
    ) {
      if (toolType) {
        filters.toolType = toolType.trim();
      }

      if (model) {
        filters.model = model.trim();
      }
    }

    // دریافت آگهی‌ها
    const ads = await Ad.find(filters)
      .populate(
        'seller',
        'firstName lastName phone province city'
      )
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: ads.length,
      ads,
    });

  } catch (error) {
    console.error('FIND ADS ERROR:', error);

    return res.status(500).json({
      success: false,
      message: 'خطا در جست‌وجوی آگهی‌ها',
      error: error.message,
    });
  }
};



// دریافت جزئیات یک آگهی فعال
const getAdById = async (req, res) => {
  try {
    const { id } = req.params;

    // بررسی معتبر بودن شناسه
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "شناسه آگهی معتبر نیست",
      });
    }

    // دریافت آگهی و اطلاعات فروشنده
    const ad = await Ad.findOne({
      _id: id,
      status: "ACTIVE",
    }).populate(
      "seller",
      "firstName lastName phone province city"
    );

    if (!ad) {
      return res.status(404).json({
        success: false,
        message: "آگهی پیدا نشد یا دیگر فعال نیست",
      });
    }

    return res.status(200).json({
      success: true,
      ad,
    });

  } catch (error) {
    console.error("GET AD BY ID ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "خطا در دریافت اطلاعات آگهی",
    });
  }
};



// ویرایش آگهی


const updateAd = async (req, res) => {
  try {
    const ad = await Ad.findById(req.params.id);

    if (!ad) {
      return res.status(404).json({
        success: false,
        message: "آگهی پیدا نشد",
      });
    }

    const isOwner =
      ad.seller.toString() === req.customer._id.toString();

    const isAdmin = req.customer.role === "ADMIN";

    // جلوگیری از ویرایش آگهی دیگران
    if (!isOwner && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: "اجازه ویرایش این آگهی را ندارید",
      });
    }

    // ابتدا وضعیت فعلی بررسی می‌شود
    if (
      isOwner &&
      !isAdmin &&
      ad.status !== "REJECTED"
    ) {
      return res.status(400).json({
        success: false,
        message: "فقط آگهی‌های ردشده قابل ویرایش هستند",
      });
    }

    const allowedFields = [
      "province",
      "city",
      "category",
      "woodType",
      "condition",
      "material",
      "brand",
      "color",
      "design",
      "woodSpecies",
      "cutType",
      "thickness",
      "length",
      "width",
      "toolType",
      "model",
      "power",
      "technicalDetails",
      "accessories",
      "quantity",
      "description",
      "price",
      "images",
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        ad.set(field, req.body[field]);
      }
    });

    // پس از تأیید مجاز بودن ویرایش، ارسال مجدد
    if (isOwner && !isAdmin) {
      ad.status = "PENDING";
      ad.rejectionReason = null;
    }

    const updatedAd = await ad.save();

    return res.status(200).json({
      success: true,
      message:
        isOwner && !isAdmin
          ? "آگهی اصلاح شد و برای بررسی مجدد ارسال شد"
          : "آگهی با موفقیت ویرایش شد",
      ad: updatedAd,
    });

  } catch (error) {
    console.error("UPDATE AD ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "خطا در ویرایش آگهی",
      error: error.message,
    });
  }
};





// حذف آگهی
const deleteAd = async (req, res) => {
  try {
    const ad = await Ad.findById(req.params.id);

    if (!ad) {
      return res.status(404).json({
        message: "آگهی پیدا نشد",
      });
    }

    const isOwner =
      ad.seller.toString() === req.customer._id.toString();

    const isAdmin = req.customer.role === "ADMIN";

    if (!isOwner && !isAdmin) {
      return res.status(403).json({
        message: "شما اجازه حذف این آگهی را ندارید",
      });
    }

    await ad.deleteOne();

    return res.status(200).json({
      message: "آگهی با موفقیت حذف شد",
    });

  } catch (error) {
    return res.status(500).json({
      message: "خطا در حذف آگهی",
      error: error.message,
    });
  }
};

// دریافت جدیدترین آگهی‌های فعال برای صفحه اصلی
const getLatestAds = async (req, res) => {
  try {
    const requestedLimit = Number(req.query.limit) || 8;
    const limit = Math.min(Math.max(requestedLimit, 1), 20);

    const ads = await Ad.find({ status: 'ACTIVE' })
      .populate(
        'seller',
        'firstName lastName phone province city'
      )
      .sort({ createdAt: -1 })
      .limit(limit);

    return res.status(200).json({
      success: true,
      count: ads.length,
      ads,
    });
  } catch (error) {
    console.error('GET LATEST ADS ERROR:', error);

    return res.status(500).json({
      success: false,
      message: 'خطا در دریافت جدیدترین آگهی‌ها',
    });
  }
};

// دریافت تمام آگهی‌های کاربر واردشده
const getMyAds = async (req, res) => {
  try {
    const ads = await Ad.find({
      seller: req.customer._id,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: ads.length,
      ads,
    });

  } catch (error) {
    console.error('GET MY ADS ERROR:', error);

    return res.status(500).json({
      success: false,
      message: 'خطا در دریافت آگهی‌های شما.',
      error: error.message,
    });
  }
};

const getMyAdById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "شناسه آگهی معتبر نیست",
      });
    }

    const ad = await Ad.findOne({
      _id: id,
      seller: req.customer._id,
    }).populate(
      "seller",
      "firstName lastName phone province city"
    );

    if (!ad) {
      return res.status(404).json({
        success: false,
        message: "آگهی پیدا نشد یا متعلق به شما نیست",
      });
    }

    return res.status(200).json({
      success: true,
      ad,
    });

  } catch (error) {
    console.error("GET MY AD BY ID ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "خطا در دریافت اطلاعات آگهی",
    });
  }
};

module.exports = {
  createAd,
  findAds,
  updateAd,
  deleteAd,
  getLatestAds,
  getAdById,
  getMyAds,
  getMyAdById
};
