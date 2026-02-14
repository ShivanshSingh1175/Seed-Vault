# 🎬 2-Minute Demo Script

Perfect for hackathon presentations and live demos.

## Setup (Before Demo)

1. Open application in browser
2. Connect MetaMask to Sepolia
3. Have 0.05 ETH in wallet
4. Open browser console (F12) for effect
5. Zoom map to show North India region
6. Have backup screenshots ready

## Demo Flow (2:00)

### Opening (0:00 - 0:15)

**Say:**
> "This is the Bio-Cultural Flood-Resilient Seed Vault - a blockchain-powered system that protects indigenous seed varieties from climate disasters."

**Show:**
- Pan across map showing seed markers
- Point to different colored markers
- Highlight vault locations (blue squares)

**Say:**
> "Green markers are low-risk seeds, orange is medium, red is high-risk. Blue squares are community seed vaults."

---

### Feature 1: Seed Intelligence (0:15 - 0:35)

**Do:**
- Click on a green seed marker (e.g., Basmati Rice in Dehradun)

**Say:**
> "Each seed has a resilience score based on traits like deep roots and water tolerance. This Basmati rice has a 0.8 resilience score."

**Show:**
- Point to resilience score in popup
- Read oral history snippet
- Show elevation data

**Say:**
> "We preserve oral histories from farmers - this variety has survived monsoon floods for 200 years."

---

### Feature 2: Flood Alert Simulation (0:35 - 1:05)

**Do:**
1. Click "Trigger Flood Alert" button
2. Select "Dehradun" from dropdown
3. Click confirm

**Say:**
> "Now watch what happens when we simulate a flood alert in Dehradun..."

**Show:**
- Watch markers change color in real-time
- Point to risk scores increasing
- Show red circles appearing around high-risk seeds

**Say:**
> "Risk scores automatically increase for nearby seeds. The system identifies which seeds need immediate evacuation."

**Do:**
- Scroll to seed list on left
- Click "Evacuate Seed" on a high-risk seed

**Say:**
> "Community members can evacuate seeds to safety with one click."

---

### Feature 3: Blockchain Funding (1:05 - 1:45)

**Do:**
1. Scroll to vault panel on right
2. Select a vault with ~50% funding

**Say:**
> "Communities need funding to build climate-resilient seed vaults. This vault in Bihar needs 2 ETH and has raised 0.8 so far."

**Do:**
1. Enter "0.01" in amount field
2. Click "Fund 0.01 ETH"
3. Approve MetaMask transaction quickly

**Say:**
> "Anyone can fund vaults using cryptocurrency. MetaMask handles the transaction..."

**Show:**
- MetaMask popup (approve quickly)
- Wait for confirmation
- Show progress bar update

**Say:**
> "Transaction confirmed! The progress bar updates in real-time. All funding is transparent on the blockchain."

---

### Feature 4: Event Logging (1:45 - 2:00)

**Do:**
- Scroll to event log at bottom right

**Say:**
> "Every action is logged - flood alerts, evacuations, and funding events. This creates an immutable record for accountability."

**Show:**
- Point to recent events
- Show transaction hash
- Highlight timestamps

**Say:**
> "This system combines indigenous knowledge, climate science, and blockchain technology to protect our agricultural heritage. Thank you!"

---

## Backup Talking Points

If something breaks, pivot to:

### Plan B: Screenshot Walkthrough
- Show pre-captured screenshots
- Explain each feature
- Show code architecture diagram

### Plan C: Technical Deep Dive
- Explain the tech stack
- Show smart contract code
- Discuss resilience scoring algorithm

### Plan D: Impact Story
- Focus on the problem (climate change + seed loss)
- Explain why indigenous seeds matter
- Discuss scalability and real-world deployment

---

## Key Messages to Emphasize

1. **Cultural Preservation**: "We're not just saving seeds, we're preserving 200+ years of agricultural knowledge"

2. **Climate Resilience**: "These indigenous varieties have traits that modern crops lack - deep roots, flood tolerance"

3. **Blockchain Transparency**: "Every donation is tracked on-chain. Communities can prove funding to donors"

4. **Real-Time Response**: "When floods hit, the system immediately identifies at-risk seeds"

5. **Scalability**: "Built on free tiers - this can scale to thousands of seeds across multiple countries"

---

## Common Questions & Answers

**Q: Is this on mainnet?**
A: "Currently Sepolia testnet for demo. Production would use Polygon or Optimism for low gas fees."

**Q: How do you get the seed data?**
A: "We partner with local farming communities. They provide GPS coordinates and oral histories."

**Q: What about internet access in rural areas?**
A: "The system works offline-first. Communities sync when they have connectivity."

**Q: How accurate is the flood prediction?**
A: "This demo uses simulation. Production would integrate with weather APIs and satellite data."

**Q: Can this work in other countries?**
A: "Absolutely. The system is region-agnostic. Just load different seed data and flood zones."

---

## Technical Details (If Asked)

- **Frontend**: React + Vite, Leaflet for maps, Ethers.js for Web3
- **Backend**: FastAPI (Python), Supabase (PostgreSQL + PostGIS)
- **Smart Contract**: Solidity 0.8.20, OpenZeppelin libraries
- **Deployment**: Vercel + Render free tiers
- **Database**: 50 seeds, 10 vaults, real GPS coordinates
- **Scoring Algorithm**: Rule-based (0.5 base + trait bonuses)

---

## Demo Checklist

Before presenting:

- [ ] Backend is running (check /docs endpoint)
- [ ] Frontend loads without errors
- [ ] MetaMask connected to Sepolia
- [ ] Have 0.05+ ETH in wallet
- [ ] Browser zoom at 100%
- [ ] Close unnecessary tabs
- [ ] Disable notifications
- [ ] Test flood alert works
- [ ] Test evacuation works
- [ ] Test funding transaction works
- [ ] Have backup screenshots ready
- [ ] Know your contract address
- [ ] Practice timing (aim for 1:45, buffer for 2:00)

---

## Presentation Tips

1. **Speak Slowly**: You know the system, judges don't
2. **Show, Don't Tell**: Click things, don't just describe
3. **Handle Errors Gracefully**: "This is a demo environment, but in production..."
4. **Emphasize Impact**: Connect features to real-world problems
5. **Be Enthusiastic**: You built something cool, show it!
6. **Time Management**: If running long, skip evacuation feature
7. **End Strong**: Finish with the impact statement

---

## Post-Demo

After presenting:

1. Share GitHub repo link
2. Share live demo URL
3. Share contract address on Sepolia Etherscan
4. Offer to answer technical questions
5. Connect with interested judges/attendees

Good luck! 🚀
