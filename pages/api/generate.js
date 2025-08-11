import OpenAI from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export default async function handler(req, res) {
  const { magaca, cinwaan, sookoobid, khibrad, waxbarasho, xirfado, xiriir } = req.body;

  const prompt = `
Samee CV ku qoran af Soomaali adigoo isticmaalaya xogtaan:
Magaca: ${magaca}
Cinwaanka/Xilka: ${cinwaan}
Soo koobid: ${sookoobid}
Khibradda Shaqo: ${khibrad}
Waxbarasho: ${waxbarasho}
Xirfadaha: ${xirfado}
Xogta Xiriirka: ${xiriir}

Fadlan qor CV si nadiif ah oo xirfad leh, kuna saleysan xogtaan.
  `;

  try {
    const chat = await openai.chat.completions.create({
      messages: [{ role: "user", content: prompt }],
      model: "gpt-4",
    });
    res.status(200).json({ result: chat.choices[0].message.content });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}