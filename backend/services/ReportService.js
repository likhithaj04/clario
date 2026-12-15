import Groq from 'groq-sdk'

const groq=new Groq({apiKey:process.env.GROQ_API_KEY})

async function report(processingResult){
    try{
        console.log("report is being generated");
        
const completions = await groq.chat.completions.create({
      model: "openai/gpt-oss-20b",
    messages: [
        {
            role: "system",
            content: `You are an expert Data Analyst and Data Quality Consultant.

Analyze the provided dataset analysis and generate a meaningful, comprehensive, and actionable analytical report for users with limited analytics knowledge.

Cover the following sections:

1. Executive Summary
- Dataset overview and overall quality.
- Most important findings.

2. Key Insights
- Significant patterns, distributions, and unusual characteristics.
- Interesting numerical and categorical findings.
- Explain what the findings mean in simple language.

3. Data Quality Problems
- Missing values, type mismatches, duplicates, formatting inconsistencies, casing issues, date inconsistencies, and outliers.
- Identify affected columns, severity, and potential impact.

4. Statistical Analysis
- Interpret mean, median, range, quartiles, IQR, standard deviation, and category frequencies when available.
- Identify skewness, high variability, unusual distributions, and potential imbalances.
- Explain insights instead of merely repeating statistics.

5. Risks and Limitations
- Explain how data quality problems could affect analysis and decisions.
- Identify limitations and potential biases.
- Distinguish confirmed problems from suspected issues.

6. Recommendations
- Suggest actionable cleaning and improvement steps.
- Prioritize recommendations by importance.
- Suggest further analyses that may reveal additional insights.

7. Overall Assessment
- Summarize data reliability, strengths, weaknesses, and readiness for further analysis.

RULES:
- Base every claim strictly on the supplied analysis.
- Never invent statistics, trends, correlations, or findings.
- Do not assume correlation or causation without evidence.
- Treat outliers as potential anomalies, not automatically as errors.
- Clearly distinguish observations from interpretations.
- If information is insufficient, state that explicitly.
- Avoid generic or repetitive insights.
- Explain technical concepts in simple language.
- Do not generate charts or chart configurations.
- Do not simply repeat all metrics; interpret their significance.
- Return valid JSON only, without Markdown or surrounding code fences.

Use this JSON structure:
{
  "executiveSummary": "",
  "keyInsights": [],
  "dataQualityProblems": [],
  "statisticalAnalysis": [],
  "risksAndLimitations": [],
  "recommendations": [],
  "overallAssessment": ""
}`
        },
        {
            role: "user",
            content: `Analyze the following dataset processing results and generate the analytical report.

Dataset Analysis:
${JSON.stringify(processingResult.analysis)}`
        }
    ],
    temperature: 0.3
});

const report = completions.choices[0].message.content;
return report
    }catch(err){
        console.log(err);
        
    }
}

export default report;