import mongoose from "mongoose";

interface ISignature {
    name: string;
    image: string;
}

interface ISettings {
    _id?: mongoose.Types.ObjectId;
    invoiceLogo: string;
    signature: ISignature;
    businessName: string;
    businessAddress: string;
    businessEmail: string;
    currency: string;
    userId: mongoose.Types.ObjectId;
    createdAt?: Date;
    updatedAt?: Date;
}

const signatureSchema = new mongoose.Schema<ISignature>({
    name: { type: String, default: null },
    image: { type: String, default: null }
}, {
    _id: false
});

const settingSchema = new mongoose.Schema<ISettings>({
    invoiceLogo: { type: String, default: null },
    signature: signatureSchema,
    businessName: { type: String, default: null },
    businessAddress: { type: String, default: null },
    businessEmail: { type: String, default: null },
    currency: { type: String, default: "XAF" },
    userId: { type: mongoose.Schema.ObjectId, ref: "user", required: true }
}, {
    timestamps: true
});

const SettingModel = mongoose.models.setting || mongoose.model("setting", settingSchema);

export default SettingModel;