export const deskThemes = [
  { id: 'green', label: 'Library green', points: 0, color: '#214e3b' },
  { id: 'blue', label: 'Harbor blue', points: 250, color: '#274d70' },
  { id: 'clay', label: 'Fired clay', points: 750, color: '#85452f' },
  { id: 'plum', label: 'Evening plum', points: 1500, color: '#664363' },
]
export function rewardProgress(points) {
  const earned = Number.isFinite(points) ? Math.max(0, points) : 0
  const next = deskThemes.find(theme => theme.points > earned)
  const previous = [...deskThemes].reverse().find(theme => theme.points <= earned)
  return { earned, next, remaining: next ? next.points - earned : 0, percent: next ? Math.round((earned - previous.points) / (next.points - previous.points) * 100) : 100 }
}
export function availableTheme(id, points) {
  return deskThemes.find(theme => theme.id === id && theme.points <= rewardProgress(points).earned) || deskThemes[0]
}
export const dealBreaks = [
 { title: 'The vanishing profit trick', prompt: 'Northstar collects a $40 invoice for work it recorded last month. Ignore taxes. What happens to profit today?', options: ['$40 more profit', 'No new profit', '$40 less profit'], correct: 1, explanation: 'Cash arrives, receivables fall. The revenue was already earned last month. A second profit entry would count the sale twice.' },
 { title: 'Spot the expensive shortcut', prompt: 'A company has enterprise value of $500, debt of $120 and excess cash of $20. Simplified equity value is…', options: ['$400', '$600', '$360'], correct: 0, explanation: 'Equity value = enterprise value − debt + excess cash = 500 − 120 + 20 = $400. Match the value to the owners’ claim.' },
 { title: 'The growth plot twist', prompt: 'Sales are rising, but customers take longer to pay. All else equal, what does a rise in receivables do to operating cash flow?', options: ['Raises it', 'Has no effect', 'Lowers it'], correct: 2, explanation: 'More sales remain uncollected. The receivables increase is deducted when reconciling net income to operating cash flow.' },
 { title: 'A machine is not a margin', prompt: 'Northstar buys equipment for $30 cash. Assume no depreciation yet. Which immediate effect is right?', options: ['Profit falls $30', 'Cash falls; equipment rises', 'Revenue rises $30'], correct: 1, explanation: 'The purchase exchanges cash for a long-lived asset. Depreciation affects profit over its useful life; the purchase is an investing cash outflow.' },
]
