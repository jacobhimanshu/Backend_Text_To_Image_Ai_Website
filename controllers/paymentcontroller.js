import userModel from "../models/userModel.js";

export const mockPayment = async (req, res) => {
  try {
    const { plan } = req.body
    const userId = req.body.userId

    let credits = 0
    let amount = 0

    switch (plan) {
      case "Basic":
        credits = 25
        amount = 10
        break

      case "Advanced":
        credits = 70
        amount = 30
        break

      case "Premier":
        credits = 150
        amount = 50
        break

      default:
        return res.json({ success: false, message: "Invalid plan" })
    }

    await userModel.findByIdAndUpdate(
      userId,
      { $inc: { creditBalance: credits } }
    )

    res.json({
      success: true,
      message: `₹${amount} mock payment successful`,
      creditsAdded: credits
    })

  } catch (error) {
    res.json({ success: false, message: error.message })
  }
}

