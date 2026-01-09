'use client'

import { Check, X } from "lucide-react"

export function PricingComparison() {
  const features = [
    { name: "Gym Equipment Access", starter: true, basic: true, premium: true, elite: true },
    { name: "Locker Room", starter: true, basic: true, premium: true, elite: true },
    { name: "Mobile App", starter: true, basic: true, premium: true, elite: true },
    { name: "Group Classes", starter: false, basic: true, premium: true, elite: true },
    { name: "Personal Training", starter: false, basic: false, premium: "2/month", elite: "Unlimited" },
    { name: "Nutrition Guidance", starter: false, basic: "Basic", premium: "Advanced", elite: "Custom Plans" },
    { name: "Guest Passes", starter: false, basic: "1/month", premium: "3/month", elite: "Unlimited" },
    { name: "Sauna & Steam", starter: false, basic: false, premium: true, elite: true },
    { name: "Recovery Services", starter: false, basic: false, premium: false, elite: true },
    { name: "VIP Locker Room", starter: false, basic: false, premium: false, elite: true },
    { name: "24/7 Access", starter: false, basic: false, premium: false, elite: true },
  ]

  const plans = [
    { id: "starter", name: "Starter", price: "$19" },
    { id: "basic", name: "Basic", price: "$39" },
    { id: "premium", name: "Premium", price: "$69" },
    { id: "elite", name: "Elite", price: "$129" },
  ]

  const renderFeatureValue = (value: boolean | string) => {
    if (value === true) {
      return <Check className="w-5 h-5 text-green-500 mx-auto" />
    } else if (value === false) {
      return <X className="w-5 h-5 text-gray-500 mx-auto" />
    } else {
      return <span className="text-sm text-gray-300 text-center">{value}</span>
    }
  }

  return (
    <section className="py-20 bg-gray-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Compare Plans
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            See what&apos;s included in each membership tier
          </p>
        </div>

        <div className="bg-gray-900 rounded-xl overflow-hidden border border-gray-700">
          {/* Header */}
          <div className="grid grid-cols-5 gap-4 p-6 border-b border-gray-700">
            <div className="text-white font-semibold">Features</div>
            {plans.map((plan) => (
              <div key={plan.id} className="text-center">
                <div className="text-white font-semibold">{plan.name}</div>
                <div className="text-red-500 font-bold">{plan.price}/mo</div>
              </div>
            ))}
          </div>

          {/* Features */}
          {features.map((feature, index) => (
            <div
              key={feature.name}
              className={`grid grid-cols-5 gap-4 p-4 ${
                index % 2 === 0 ? 'bg-gray-800' : 'bg-gray-900'
              }`}
            >
              <div className="text-gray-300 font-medium">{feature.name}</div>
              <div className="text-center">
                {renderFeatureValue(feature.starter)}
              </div>
              <div className="text-center">
                {renderFeatureValue(feature.basic)}
              </div>
              <div className="text-center">
                {renderFeatureValue(feature.premium)}
              </div>
              <div className="text-center">
                {renderFeatureValue(feature.elite)}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-400 mb-6">
            All plans include free cancellation and no setup fees
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="flex items-center text-gray-300">
              <Check className="w-4 h-4 text-green-500 mr-2" />
              No contracts
            </div>
            <div className="flex items-center text-gray-300">
              <Check className="w-4 h-4 text-green-500 mr-2" />
              Cancel anytime
            </div>
            <div className="flex items-center text-gray-300">
              <Check className="w-4 h-4 text-green-500 mr-2" />
              Money-back guarantee
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}