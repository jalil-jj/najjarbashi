
const mongoose = require("mongoose");

const adSchema = new mongoose.Schema(
  {
    // فروشنده
    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Customer",
      required: true,
    },

    // موقعیت آگهی
    province: {
      type: String,
      required: true,
      trim: true,
    },

    city: {
      type: String,
      required: true,
      trim: true,
    },

    // دسته‌بندی اصلی آگهی
    category: {
      type: String,
      enum: [
        "ARTIFICIAL_WOOD",
        "NATURAL_WOOD",
        "POWER_TOOL",
        "HAND_TOOL",
      ],
      required: true,
    },

    // ماهیت چوب
    woodType: {
      type: String,
      enum: ["NATURAL", "ARTIFICIAL"],
    },

    // وضعیت محصول
    condition: {
      type: String,
      enum: ["NEW", "USED"],
      required: true,
    },

    // جنس متریال
    material: {
      type: String,
      trim: true,
    },

    // برند
    brand: {
      type: String,
      trim: true,
    },

    // مشخصات رنگ
    color: {
      code: {
        type: String,
        trim: true,
      },
      name: {
        type: String,
        trim: true,
      },
    },

    // طرح چوب مصنوعی
    design: {
      type: String,
      trim: true,
    },

    // مشخصات چوب طبیعی
    woodSpecies: {
      type: String,
      trim: true,
    },

    cutType: {
      type: String,
      trim: true,
    },

    // ابعاد چوب بر حسب سانتی‌متر
    thickness: {
      type: Number,
      min: 1,
    },

    length: {
      type: Number,
      min: 1,
    },

    width: {
      type: Number,
      min: 1,
    },

    // مشخصات ابزار
    toolType: {
      type: String,
      trim: true,
    },

    model: {
      type: String,
      trim: true,
    },

    power: {
      type: String,
      trim: true,
    },

    technicalDetails: {
      type: String,
      trim: true,
    },

    accessories: {
      type: String,
      trim: true,
    },

    // تعداد
    quantity: {
      type: Number,
      default: 1,
      min: 1,
    },

    // توضیحات
    description: {
      type: String,
      trim: true,
      maxlength: 2000,
    },

    // قیمت کل
    price: {
      type: Number,
      required: true,
      min: 0,
    },

    // تصاویر
    images: [
      {
        type: String,
      },
    ],

    // مبلغ هزینه ثبت آگهی
    adFee: {
      type: Number,
      default: 0,
      min: 0,
    },

    // استفاده از سهمیه رایگان
    isFree: {
      type: Boolean,
      default: false,
    },

    // وضعیت آگهی
    status: {
      type: String,
      enum: [
        "PENDING",
        "ACTIVE",
        "REJECTED",
        "SOLD",
        "INACTIVE",
      ],
      default: "PENDING",
    },

    rejectionReason: {
      type: String,
      trim: true,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// اعتبارسنجی مشخصات متناسب با دسته‌بندی
adSchema.pre("validate", function () {
  if (this.category === "ARTIFICIAL_WOOD") {
    this.woodType = "ARTIFICIAL";

    if (!this.material) {
      this.invalidate("material", "جنس متریال الزامی است");
    }

    if (!this.color?.code || !this.color?.name) {
      this.invalidate("color", "کد و نام رنگ الزامی است");
    }

    if (!this.design) {
      this.invalidate("design", "طرح محصول الزامی است");
    }
  }

  if (this.category === "NATURAL_WOOD") {
    this.woodType = "NATURAL";

    if (!this.woodSpecies) {
      this.invalidate("woodSpecies", "نوع چوب الزامی است");
    }
  }

  if (
    this.category === "ARTIFICIAL_WOOD" ||
    this.category === "NATURAL_WOOD"
  ) {
    if (!this.thickness) {
      this.invalidate("thickness", "ضخامت الزامی است");
    }

    if (!this.length) {
      this.invalidate("length", "طول الزامی است");
    }

    if (!this.width) {
      this.invalidate("width", "عرض الزامی است");
    }
  }

  if (
    this.category === "POWER_TOOL" ||
    this.category === "HAND_TOOL"
  ) {
    if (!this.toolType) {
      this.invalidate("toolType", "نوع ابزار الزامی است");
    }
  }
});

module.exports = mongoose.model("Ad", adSchema);
