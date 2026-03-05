import { useState } from "react";
import {
  ChevronDown, ChevronRight, Save, Send, Upload, Camera,
  CheckCircle2, Circle, AlertCircle, ArrowLeft
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Link } from "react-router-dom";

const sections = [
  {
    title: "1. Personal Hygiene",
    questions: [
      { id: "q1", text: "Are all staff wearing clean uniforms?", type: "checklist" },
      { id: "q2", text: "Are hair nets/caps worn in production areas?", type: "checklist" },
      { id: "q3", text: "Hand washing facilities adequately stocked?", type: "checklist" },
      { id: "q4", text: "Additional observations:", type: "text" },
    ],
  },
  {
    title: "2. Equipment & Utensils",
    questions: [
      { id: "q5", text: "All equipment cleaned and sanitized before use?", type: "checklist" },
      { id: "q6", text: "Equipment in good condition (no damage/rust)?", type: "checklist" },
      { id: "q7", text: "Cleaning schedule followed?", type: "dropdown", options: ["Yes - on schedule", "Partially", "No - behind schedule"] },
      { id: "q8", text: "Upload equipment condition photos:", type: "upload" },
    ],
  },
  {
    title: "3. Temperature Controls",
    questions: [
      { id: "q9", text: "Refrigerator temperature (°C):", type: "text" },
      { id: "q10", text: "Freezer temperature (°C):", type: "text" },
      { id: "q11", text: "Hot holding temperature (°C):", type: "text" },
      { id: "q12", text: "All temperatures within acceptable range?", type: "checklist" },
    ],
  },
  {
    title: "4. Storage & Labeling",
    questions: [
      { id: "q13", text: "Products stored off the floor?", type: "checklist" },
      { id: "q14", text: "FIFO rotation followed?", type: "checklist" },
      { id: "q15", text: "All products properly labeled with dates?", type: "checklist" },
      { id: "q16", text: "Allergens stored separately?", type: "checklist" },
    ],
  },
  {
    title: "5. Pest Control",
    questions: [
      { id: "q17", text: "Evidence of pest activity?", type: "dropdown", options: ["None observed", "Minor signs", "Active infestation"] },
      { id: "q18", text: "Pest control stations intact?", type: "checklist" },
      { id: "q19", text: "Doors and windows properly sealed?", type: "checklist" },
      { id: "q20", text: "Comments:", type: "text" },
    ],
  },
];

const AuditFormPage = () => {
  const [openSections, setOpenSections] = useState<Record<number, boolean>>({ 0: true });
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const toggleSection = (idx: number) => {
    setOpenSections((p) => ({ ...p, [idx]: !p[idx] }));
  };

  const totalQ = sections.reduce((a, s) => a + s.questions.length, 0);
  const answeredQ = Object.keys(answers).length;
  const progressPct = Math.round((answeredQ / totalQ) * 100);

  const setAnswer = (id: string, val: string) => {
    setAnswers((p) => ({ ...p, [id]: val }));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <header className="sticky top-0 z-50 bg-card border-b">
        <div className="container flex items-center justify-between h-14">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" asChild>
              <Link to="/dashboard"><ArrowLeft className="h-4 w-4 mr-1" /> Back</Link>
            </Button>
            <span className="text-sm font-semibold">Daily Food Safety Audit</span>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm"><Save className="h-4 w-4 mr-1" /> Save Draft</Button>
            <Button size="sm"><Send className="h-4 w-4 mr-1" /> Submit</Button>
          </div>
        </div>
      </header>

      <div className="container py-6 max-w-3xl">
        {/* Progress */}
        <Card className="mb-6">
          <CardContent className="pt-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Progress</span>
              <span className="text-sm text-muted-foreground">{answeredQ}/{totalQ} questions ({progressPct}%)</span>
            </div>
            <Progress value={progressPct} className="h-2" />
          </CardContent>
        </Card>

        {/* Form info */}
        <Card className="mb-6">
          <CardContent className="pt-5 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Date</span>
              <div className="font-medium">Mar 5, 2026</div>
            </div>
            <div>
              <span className="text-muted-foreground">Department</span>
              <div className="font-medium">Production</div>
            </div>
            <div>
              <span className="text-muted-foreground">Auditor</span>
              <div className="font-medium">John Doe</div>
            </div>
            <div>
              <span className="text-muted-foreground">Form Type</span>
              <div className="font-medium">Daily Checklist</div>
            </div>
          </CardContent>
        </Card>

        {/* Sections */}
        {sections.map((section, sIdx) => (
          <Card key={sIdx} className="mb-4">
            <button
              onClick={() => toggleSection(sIdx)}
              className="w-full flex items-center justify-between p-4 text-left hover:bg-muted/30 rounded-t-lg"
            >
              <div className="flex items-center gap-2">
                {openSections[sIdx] ? <ChevronDown className="h-4 w-4 text-muted-foreground" /> : <ChevronRight className="h-4 w-4 text-muted-foreground" />}
                <span className="font-semibold text-sm">{section.title}</span>
              </div>
              <span className="text-xs text-muted-foreground">
                {section.questions.filter((q) => answers[q.id]).length}/{section.questions.length}
              </span>
            </button>
            {openSections[sIdx] && (
              <CardContent className="pt-0 space-y-4">
                {section.questions.map((q) => (
                  <div key={q.id} className="border rounded-lg p-3">
                    <div className="flex items-start gap-2 mb-2">
                      {answers[q.id] ? (
                        <CheckCircle2 className="h-4 w-4 text-success mt-0.5 shrink-0" />
                      ) : (
                        <Circle className="h-4 w-4 text-muted-foreground/40 mt-0.5 shrink-0" />
                      )}
                      <span className="text-sm">{q.text}</span>
                    </div>

                    {q.type === "checklist" && (
                      <div className="flex gap-2 ml-6">
                        {["Pass", "Fail", "N/A"].map((opt) => (
                          <button
                            key={opt}
                            onClick={() => setAnswer(q.id, opt)}
                            className={`px-3 py-1.5 text-xs rounded-md border transition-colors ${
                              answers[q.id] === opt
                                ? opt === "Pass" ? "bg-success/10 border-success text-success"
                                : opt === "Fail" ? "bg-destructive/10 border-destructive text-destructive"
                                : "bg-secondary border-border text-secondary-foreground"
                                : "hover:bg-muted"
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    )}

                    {q.type === "text" && (
                      <input
                        className="ml-6 w-[calc(100%-1.5rem)] rounded-md border bg-background px-3 py-2 text-sm"
                        placeholder="Enter value..."
                        value={answers[q.id] || ""}
                        onChange={(e) => setAnswer(q.id, e.target.value)}
                      />
                    )}

                    {q.type === "dropdown" && (
                      <select
                        className="ml-6 rounded-md border bg-background px-3 py-2 text-sm"
                        value={answers[q.id] || ""}
                        onChange={(e) => setAnswer(q.id, e.target.value)}
                      >
                        <option value="">Select...</option>
                        {q.options?.map((o) => <option key={o} value={o}>{o}</option>)}
                      </select>
                    )}

                    {q.type === "upload" && (
                      <div className="ml-6">
                        <button
                          onClick={() => setAnswer(q.id, "uploaded")}
                          className="flex items-center gap-2 rounded-md border border-dashed px-4 py-3 text-sm text-muted-foreground hover:bg-muted/30"
                        >
                          <Upload className="h-4 w-4" />
                          Click to upload or drag files
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </CardContent>
            )}
          </Card>
        ))}

        {/* Signature */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-base">Digital Signature</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-32 rounded-lg border-2 border-dashed flex items-center justify-center text-muted-foreground text-sm">
              Sign here using mouse or touch
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              By signing, you confirm the accuracy of this audit report.
            </p>
          </CardContent>
        </Card>

        <div className="flex gap-3 justify-end pb-8">
          <Button variant="outline"><Save className="h-4 w-4 mr-1" /> Save Draft</Button>
          <Button><Send className="h-4 w-4 mr-1" /> Submit Audit</Button>
        </div>
      </div>
    </div>
  );
};

export default AuditFormPage;
