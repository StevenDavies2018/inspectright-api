const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: "10mb" }));

app.get("/", (req, res) => {
  res.json({
    status: "ok",
    service: "InspectRight API",
    message: "API is running"
  });
});

app.post("/analyze_inspection_report", async (req, res) => {
  try {
    const { file_url, report_text } = req.body;

    if (!file_url && !report_text) {
      return res.status(400).json({
        status: "error",
        error: {
          code: "INVALID_INPUT",
          message: "Provide file_url or report_text"
        }
      });
    }

    const mockResponse = {
      status: "success",
      preview_summary:
        "This home appears generally in decent condition, but there are several items worth attention before purchase.",
      issue_count: 4,
      preview_findings: [
        "Garage fire separation issue",
        "Rear drainage concern",
        "Foundation cracks to monitor"
      ],
      full_analysis: {
        overall_assessment: {
          condition_summary:
            "Generally decent condition with several moderate follow-up items.",
          plain_english_summary:
            "The home appears to be in generally good shape for its age, but there are several issues a buyer should understand before closing.",
          overall_risk_level: "moderate",
          purchase_impact:
            "The home may still be a reasonable purchase, but the flagged items should be reviewed before closing."
        },
        priority_items: [
          {
            title: "Garage fire separation issue",
            severity: "high",
            reason: "Important safety concern",
            recommended_action: "Request repair or contractor quote"
          },
          {
            title: "Rear grading toward house",
            severity: "high",
            reason: "Potential moisture risk",
            recommended_action: "Request grading correction"
          }
        ],
        findings_by_category: [],
        standard_review: {
          standard_reference_found: false,
          review_result: "no_standard_reference_found",
          standard_review_notes:
            "This is a placeholder mock response until full analysis is connected."
        }
      }
    };

    return res.json(mockResponse);
  } catch (error) {
    console.error("Analyze error:", error);
    return res.status(500).json({
      status: "error",
      error: {
        code: "SERVER_ERROR",
        message: "Something went wrong while analyzing the report"
      }
    });
  }
});

app.listen(PORT, () => {
  console.log(`InspectRight API listening on port ${PORT}`);
});