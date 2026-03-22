import { useState, type FormEvent, type ChangeEvent } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Send, Upload, User, Mail, GraduationCap, CheckCircle2 } from "lucide-react";

const WHATSAPP_NUMBER = "254768305298"; // Updated WhatsApp number

interface FormData {
  fullName: string;
  email: string;
  classProgram: string;
  screenshot: File | null;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  classProgram?: string;
  screenshot?: string;
}

const StudentForm = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    classProgram: "",
    screenshot: null,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [fileName, setFileName] = useState("");

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    } else if (formData.fullName.trim().length > 100) {
      newErrors.fullName = "Name must be less than 100 characters";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Gmail address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address";
    } else if (formData.email.trim().length > 255) {
      newErrors.email = "Email must be less than 255 characters";
    }

    if (!formData.classProgram.trim()) {
      newErrors.classProgram = "Service / Package is required";
    } else if (formData.classProgram.trim().length > 100) {
      newErrors.classProgram = "Must be less than 100 characters";
    }

    if (!formData.screenshot) {
      newErrors.screenshot = "Proof of payment screenshot is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const validTypes = ["image/jpeg", "image/png", "image/jpg"];
      if (!validTypes.includes(file.type)) {
        setErrors((prev) => ({ ...prev, screenshot: "Only JPG/PNG images are allowed" }));
        e.target.value = "";
        return;
      }
      if (file.size > 10 * 1024 * 1024) {
        setErrors((prev) => ({ ...prev, screenshot: "File must be under 10MB" }));
        e.target.value = "";
        return;
      }
      setFormData((prev) => ({ ...prev, screenshot: file }));
      setFileName(file.name);
      setErrors((prev) => ({ ...prev, screenshot: undefined }));
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const message = `📋 *Kalsoni Crypto Registration*

👤 *Full Name:* ${formData.fullName.trim()}
📧 *Gmail:* ${formData.email.trim()}
🎓 *Service / Package:* ${formData.classProgram.trim()}

📎 _I have attached proof of payment screenshot._`;

    const encoded = encodeURIComponent(message);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;

    toast({
      title: "Redirecting to WhatsApp",
      description: "Please attach your payment screenshot manually before sending.",
    });

    window.open(url, "_blank");
  };

  return (
    <Card className="w-full max-w-lg shadow-xl border-0 overflow-hidden">
      <div className="h-2 bg-gradient-to-r from-primary to-primary/60" />
      <CardHeader className="pb-2 pt-8 px-8">
        <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-2xl bg-primary/10 overflow-hidden">
          <img 
            src="/img/WhatsApp Image 2026-03-22 at 21.18.26.jpeg" 
            alt="Kalsoni Crypto Logo" 
            className="h-full w-full object-cover rounded-xl"
          />
        </div>
        <CardTitle className="text-2xl text-center">Kalsoni Crypto</CardTitle>
        <CardDescription className="text-center text-muted-foreground">
          Register for Kalsoni Crypto services
        </CardDescription>
      </CardHeader>
      <CardContent className="px-8 pb-8 pt-4">
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Full Name */}
          <div className="space-y-2">
            <Label htmlFor="fullName" className="flex items-center gap-2 text-sm font-medium">
              <User className="h-4 w-4 text-muted-foreground" />
              Full Name
            </Label>
            <Input
              id="fullName"
              name="fullName"
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={handleInputChange}
              className={errors.fullName ? "border-destructive ring-destructive/20 ring-2" : ""}
            />
            {errors.fullName && (
              <p className="text-sm text-destructive">{errors.fullName}</p>
            )}
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email" className="flex items-center gap-2 text-sm font-medium">
              <Mail className="h-4 w-4 text-muted-foreground" />
              Gmail Address
            </Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="example@gmail.com"
              value={formData.email}
              onChange={handleInputChange}
              className={errors.email ? "border-destructive ring-destructive/20 ring-2" : ""}
            />
            {errors.email && (
              <p className="text-sm text-destructive">{errors.email}</p>
            )}
          </div>

          {/* Class / Program */}
          <div className="space-y-2">
            <Label htmlFor="classProgram" className="flex items-center gap-2 text-sm font-medium">
              <GraduationCap className="h-4 w-4 text-muted-foreground" />
              Service / Package
            </Label>
            <Input
              id="classProgram"
              name="classProgram"
              placeholder="e.g. Basic Trading Course"
              value={formData.classProgram}
              onChange={handleInputChange}
              className={errors.classProgram ? "border-destructive ring-destructive/20 ring-2" : ""}
            />
            {errors.classProgram && (
              <p className="text-sm text-destructive">{errors.classProgram}</p>
            )}
          </div>

          {/* Screenshot Upload */}
          <div className="space-y-2">
            <Label htmlFor="screenshot" className="flex items-center gap-2 text-sm font-medium">
              <Upload className="h-4 w-4 text-muted-foreground" />
              Proof of Payment Screenshot
            </Label>
            <label
              htmlFor="screenshot"
              className={`flex cursor-pointer items-center gap-3 rounded-lg border-2 border-dashed p-4 transition-colors hover:border-primary hover:bg-primary/5 ${
                errors.screenshot ? "border-destructive bg-destructive/5" : fileName ? "border-whatsapp bg-whatsapp/5" : "border-muted"
              }`}
            >
              {fileName ? (
                <CheckCircle2 className="h-5 w-5 shrink-0 text-whatsapp" />
              ) : (
                <Upload className="h-5 w-5 shrink-0 text-muted-foreground" />
              )}
              <span className={`text-sm truncate ${fileName ? "text-foreground" : "text-muted-foreground"}`}>
                {fileName || "Click to upload JPG or PNG"}
              </span>
            </label>
            <input
              id="screenshot"
              type="file"
              accept="image/jpeg,image/png,image/jpg"
              onChange={handleFileChange}
              className="hidden"
            />
            {errors.screenshot && (
              <p className="text-sm text-destructive">{errors.screenshot}</p>
            )}
          </div>

          {/* Submit */}
          <Button
            type="submit"
            className="w-full h-12 text-base font-semibold bg-whatsapp text-whatsapp-foreground hover:bg-[hsl(var(--whatsapp-hover))] transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            <Send className="mr-2 h-5 w-5" />
            Submit via WhatsApp
          </Button>

          <p className="text-xs text-center text-muted-foreground">
            You'll be redirected to WhatsApp to send the message and attach your screenshot manually.
          </p>
        </form>
      </CardContent>
    </Card>
  );
};

export default StudentForm;
