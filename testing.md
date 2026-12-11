\# Testing - HaulCraft

| # | Test | Input | Expected | Result |

|---|---|---|---|---|

| 1 | Search match | mini | Mini trucks show | Pass |

| 2 | Search no match | xyz123 | No truck found | Pass |

| 3 | Search case ignore | MINI | Mini trucks show | Pass |

| 4 | Search spaces ignore | " mini " | Mini trucks show | Pass |

| 5 | Category filter | Heavy Trucks | Only heavy show | Pass |

| 6 | Search + Filter both | mini + Heavy | No truck found | Pass |

| 7 | Sort low to high | low | 3000 first | Pass |

| 8 | Sort high to low | high | 25000 first | Pass |

| 9 | Qty max limit | + 10 times | Stop at maxQtyRule | Pass |

| 10 | Discount 2 items | 2 items | No discount | Pass |

| 11 | Discount 3 items | 3 items | 7% discount | Pass |

| 12 | Budget over | budget 1000, total 5000 | Over Budget | Pass |

| 13 | Budget exact | budget = total | Exactly on Budget | Pass |

| 14 | Budget empty | blank | Please enter budget | Pass |

| 15 | Clear planner | confirm Yes | Planner empty | Pass |

