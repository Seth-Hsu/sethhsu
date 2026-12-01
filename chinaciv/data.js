const REGIONS = {
  "广东": {
    "gdp": 145846.8,
    "growth": 3.9,
    "income": 53669,
    "spend": 37262,
    "trade": 13268.9,
    "rev": 3001.8,
    "parcels": 4600503.2,
    "parcelGrowth": 8,
    "incomeGrowth": 4.3,
    "retailGrowth": 2.8,
    "spendGrowth": 4,
    "tradeGrowth": 3.8,
    "exports": 8433.9,
    "exportGrowth": 1.9,
    "imports": 4835.1,
    "importGrowth": 7.3,
    "parcelYield": 6.5249,
    "legal23": 465.9,
    "sites23": 496.2,
    "jobs23": 5285.7,
    "women23": 2123.3,
    "pop20": 126012510,
    "share20": 8.93,
    "share10": 7.79
  },
  "辽宁": {
    "gdp": 33182.9,
    "growth": 3.7,
    "income": 41703,
    "spend": 26933,
    "trade": 1046,
    "rev": 267.1,
    "parcels": 338742.5,
    "parcelGrowth": 16,
    "incomeGrowth": 4.7,
    "retailGrowth": 1.4,
    "spendGrowth": 3.7,
    "tradeGrowth": -2.6,
    "exports": 569.7,
    "exportGrowth": 7.4,
    "imports": 476.3,
    "importGrowth": -12.3,
    "parcelYield": 7.885,
    "legal23": 90.8,
    "sites23": 99.5,
    "jobs23": 972.4,
    "women23": 389.7,
    "pop20": 42591407,
    "share20": 3.02,
    "share10": 3.27
  },
  "江苏": {
    "gdp": 142351.5,
    "growth": 5.3,
    "income": 57971,
    "spend": 38975,
    "trade": 8318.5,
    "rev": 1083.9,
    "parcels": 1578838.3,
    "parcelGrowth": 13.5,
    "incomeGrowth": 4.6,
    "retailGrowth": 3.3,
    "spendGrowth": 4.4,
    "tradeGrowth": 5.5,
    "exports": 5533.7,
    "exportGrowth": 7.8,
    "imports": 2784.9,
    "importGrowth": 1,
    "parcelYield": 6.8652,
    "legal23": 290.7,
    "sites23": 313.4,
    "jobs23": 3881.6,
    "women23": 1460.7,
    "pop20": 84748016,
    "share20": 6.0,
    "share10": 5.87
  },
  "云南": {
    "gdp": 32765.8,
    "growth": 4.1,
    "income": 31311,
    "spend": 23335,
    "trade": 382.6,
    "rev": 155.3,
    "parcels": 180885.2,
    "parcelGrowth": 23.3,
    "incomeGrowth": 4.6,
    "retailGrowth": 2.4,
    "spendGrowth": 4.7,
    "tradeGrowth": 9.5,
    "exports": 131.6,
    "exportGrowth": 1.2,
    "imports": 251.1,
    "importGrowth": 14.5,
    "parcelYield": 8.5856,
    "legal23": 75.1,
    "sites23": 87.0,
    "jobs23": 900.4,
    "women23": 366.0,
    "pop20": 47209277,
    "share20": 3.34,
    "share10": 3.43
  },
  "山东": {
    "gdp": 103197,
    "growth": 5.5,
    "income": 44180,
    "spend": 26596,
    "trade": 4933.4,
    "rev": 695.6,
    "parcels": 1109244.2,
    "parcelGrowth": 16.5,
    "incomeGrowth": 5,
    "retailGrowth": 5.1,
    "spendGrowth": 3.7,
    "tradeGrowth": 3.9,
    "exports": 3021.2,
    "exportGrowth": 3.5,
    "imports": 1912.2,
    "importGrowth": 4.5,
    "parcelYield": 6.2709,
    "legal23": 278.5,
    "sites23": 300.2,
    "jobs23": 3250.9,
    "women23": 1254.1,
    "pop20": 101527453,
    "share20": 7.19,
    "share10": 7.15
  },
  "广西": {
    "gdp": 29727.5,
    "growth": 5.1,
    "income": 32721,
    "spend": 22142,
    "trade": 1145.4,
    "rev": 186,
    "parcels": 248274.1,
    "parcelGrowth": 23.7,
    "incomeGrowth": 5.1,
    "retailGrowth": 3,
    "spendGrowth": 4.7,
    "tradeGrowth": 7.9,
    "exports": 684.8,
    "exportGrowth": 10.1,
    "imports": 460.6,
    "importGrowth": 4.8,
    "parcelYield": 7.4917,
    "legal23": 64.4,
    "sites23": 73.0,
    "jobs23": 875.5,
    "women23": 396.7,
    "pop20": 50126804,
    "share20": 3.55,
    "share10": 3.44
  },
  "浙江": {
    "gdp": 94545,
    "growth": 5.5,
    "income": 70240,
    "spend": 47551,
    "trade": 7749.7,
    "rev": 1543,
    "parcels": 3440382.7,
    "parcelGrowth": 6.9,
    "incomeGrowth": 4.8,
    "retailGrowth": 4,
    "spendGrowth": 5.4,
    "tradeGrowth": 4.8,
    "exports": 5847.1,
    "exportGrowth": 6.5,
    "imports": 1902.7,
    "importGrowth": -0.3,
    "parcelYield": 4.485,
    "legal23": 228.0,
    "sites23": 243.1,
    "jobs23": 3208.9,
    "women23": 1226.6,
    "pop20": 64567588,
    "share20": 4.57,
    "share10": 4.06
  },
  "内蒙古": {
    "gdp": 26710,
    "growth": 4.7,
    "income": 41921,
    "spend": 29159,
    "trade": 308.6,
    "rev": 89.4,
    "parcels": 75876.3,
    "parcelGrowth": 31.4,
    "incomeGrowth": 4.6,
    "retailGrowth": 4.3,
    "spendGrowth": 3.7,
    "tradeGrowth": 5.8,
    "exports": 125.7,
    "exportGrowth": 4.9,
    "imports": 182.9,
    "importGrowth": 6.4,
    "parcelYield": 11.7823,
    "legal23": 40.9,
    "sites23": 46.2,
    "jobs23": 549.0,
    "women23": 212.5,
    "pop20": 24049155,
    "share20": 1.7,
    "share10": 1.84
  },
  "四川": {
    "gdp": 67665.3,
    "growth": 5.5,
    "income": 36120,
    "spend": 26073,
    "trade": 1441.7,
    "rev": 398.7,
    "parcels": 523354.5,
    "parcelGrowth": 10.5,
    "incomeGrowth": 5.2,
    "retailGrowth": 5.1,
    "spendGrowth": 4.8,
    "tradeGrowth": -1.8,
    "exports": 850.4,
    "exportGrowth": -2,
    "imports": 591.3,
    "importGrowth": -1.5,
    "parcelYield": 7.6182,
    "legal23": 136.7,
    "sites23": 153.3,
    "jobs23": 2114.2,
    "women23": 856.7,
    "pop20": 83674866,
    "share20": 5.93,
    "share10": 6.0
  },
  "山西": {
    "gdp": 25495.7,
    "growth": 4,
    "income": 33923,
    "spend": 22265,
    "trade": 191.8,
    "rev": 153.2,
    "parcels": 204584.9,
    "parcelGrowth": 32.4,
    "incomeGrowth": 4.6,
    "retailGrowth": 4.7,
    "spendGrowth": 5.6,
    "tradeGrowth": -21.7,
    "exports": 97.9,
    "exportGrowth": -34.6,
    "imports": 93.9,
    "importGrowth": -1.3,
    "parcelYield": 7.4883,
    "legal23": 70.0,
    "sites23": 76.8,
    "jobs23": 878.1,
    "women23": 326.6,
    "pop20": 34915616,
    "share20": 2.47,
    "share10": 2.67
  },
  "河南": {
    "gdp": 66632.8,
    "growth": 5.6,
    "income": 33215,
    "spend": 22850,
    "trade": 1308.5,
    "rev": 608.7,
    "parcels": 1162162.9,
    "parcelGrowth": 28.4,
    "incomeGrowth": 5.3,
    "retailGrowth": 5.6,
    "spendGrowth": 4.1,
    "tradeGrowth": 13.5,
    "exports": 862.6,
    "exportGrowth": 17.4,
    "imports": 445.9,
    "importGrowth": 6.7,
    "parcelYield": 5.2376,
    "legal23": 209.7,
    "sites23": 227.9,
    "jobs23": 2642.8,
    "women23": 1066.3,
    "pop20": 99365519,
    "share20": 7.04,
    "share10": 7.02
  },
  "贵州": {
    "gdp": 23562.2,
    "growth": 4.9,
    "income": 30001,
    "spend": 21770,
    "trade": 118.6,
    "rev": 119.3,
    "parcels": 133062.6,
    "parcelGrowth": 34.4,
    "incomeGrowth": 5,
    "retailGrowth": 1.7,
    "spendGrowth": 4.3,
    "tradeGrowth": -1.6,
    "exports": 72.3,
    "exportGrowth": -10.7,
    "imports": 46.3,
    "importGrowth": 17.2,
    "parcelYield": 8.9657,
    "legal23": 52.2,
    "sites23": 60.4,
    "jobs23": 663.6,
    "women23": 278.3,
    "pop20": 38562148,
    "share20": 2.73,
    "share10": 2.59
  },
  "湖北": {
    "gdp": 62660.9,
    "growth": 5.5,
    "income": 38881,
    "spend": 28769,
    "trade": 1165.5,
    "rev": 420.9,
    "parcels": 677693.2,
    "parcelGrowth": 20.3,
    "incomeGrowth": 5.2,
    "retailGrowth": 2.7,
    "spendGrowth": 3.2,
    "tradeGrowth": 17.6,
    "exports": 813,
    "exportGrowth": 19,
    "imports": 352.5,
    "importGrowth": 14.4,
    "parcelYield": 6.2108,
    "legal23": 142.3,
    "sites23": 156.3,
    "jobs23": 1834.4,
    "women23": 716.2,
    "pop20": 57752557,
    "share20": 4.09,
    "share10": 4.27
  },
  "新疆": {
    "gdp": 21462.1,
    "growth": 5.5,
    "income": 32881,
    "spend": 22657,
    "trade": 726.9,
    "rev": 82.5,
    "parcels": 59184.8,
    "parcelGrowth": 28.8,
    "incomeGrowth": 6.4,
    "retailGrowth": 3.6,
    "spendGrowth": 6.1,
    "tradeGrowth": 19.1,
    "exports": 643.6,
    "exportGrowth": 24.2,
    "imports": 83.4,
    "importGrowth": -9.4,
    "parcelYield": 13.9394,
    "legal23": 36.3,
    "sites23": 42.9,
    "jobs23": 538.7,
    "women23": 222.4,
    "pop20": 25852345,
    "share20": 1.83,
    "share10": 1.63
  },
  "福建": {
    "gdp": 60199.5,
    "growth": 5,
    "income": 50302,
    "spend": 35631,
    "trade": 2630.7,
    "rev": 457.5,
    "parcels": 669221,
    "parcelGrowth": 7.8,
    "incomeGrowth": 5.1,
    "retailGrowth": 4.4,
    "spendGrowth": 5.2,
    "tradeGrowth": -5.9,
    "exports": 1614.3,
    "exportGrowth": -7.3,
    "imports": 1016.3,
    "importGrowth": -3.7,
    "parcelYield": 6.8363,
    "legal23": 126.5,
    "sites23": 137.1,
    "jobs23": 1770.6,
    "women23": 708.6,
    "pop20": 41540086,
    "share20": 2.94,
    "share10": 2.75
  },
  "天津": {
    "gdp": 18539.8,
    "growth": 4.8,
    "income": 55918,
    "spend": 37147,
    "trade": 1168.2,
    "rev": 197.1,
    "parcels": 221068.5,
    "parcelGrowth": 14,
    "incomeGrowth": 4.4,
    "retailGrowth": 0.3,
    "spendGrowth": 3.8,
    "tradeGrowth": 2.2,
    "exports": 602.2,
    "exportGrowth": 9.5,
    "imports": 566,
    "importGrowth": -4.6,
    "parcelYield": 8.9158,
    "legal23": 42.5,
    "sites23": 45.5,
    "jobs23": 524.0,
    "women23": 205.7,
    "pop20": 13866009,
    "share20": 0.98,
    "share10": 0.97
  },
  "上海": {
    "gdp": 56708.7,
    "growth": 5.4,
    "income": 91987,
    "spend": 54765,
    "trade": 6304.4,
    "rev": 2713.3,
    "parcels": 556535.2,
    "parcelGrowth": 12.5,
    "incomeGrowth": 4.1,
    "retailGrowth": 4.6,
    "spendGrowth": 3.9,
    "tradeGrowth": 5,
    "exports": 2816.5,
    "exportGrowth": 10.2,
    "imports": 3487.9,
    "importGrowth": 1.2,
    "parcelYield": 48.7534,
    "legal23": 77.2,
    "sites23": 87.2,
    "jobs23": 1310.0,
    "women23": 566.1,
    "pop20": 24870895,
    "share20": 1.76,
    "share10": 1.72
  },
  "黑龙江": {
    "gdp": 16878,
    "growth": 4.2,
    "income": 32851,
    "spend": 24431,
    "trade": 436.9,
    "rev": 143.3,
    "parcels": 156371.1,
    "parcelGrowth": 21.1,
    "incomeGrowth": 5.1,
    "retailGrowth": 3.2,
    "spendGrowth": 4.1,
    "tradeGrowth": -0.4,
    "exports": 127.7,
    "exportGrowth": 4.5,
    "imports": 309.2,
    "importGrowth": -2.3,
    "parcelYield": 9.1641,
    "legal23": 36.9,
    "sites23": 43.2,
    "jobs23": 493.0,
    "women23": 197.2,
    "pop20": 31850088,
    "share20": 2.26,
    "share10": 2.86
  },
  "湖南": {
    "gdp": 55308.7,
    "growth": 4.8,
    "income": 39545,
    "spend": 27882,
    "trade": 756.7,
    "rev": 265.3,
    "parcels": 469937.6,
    "parcelGrowth": 2.5,
    "incomeGrowth": 5,
    "retailGrowth": 3.6,
    "spendGrowth": 4.2,
    "tradeGrowth": -4.4,
    "exports": 448.2,
    "exportGrowth": -4.6,
    "imports": 308.5,
    "importGrowth": -4.1,
    "parcelYield": 5.6454,
    "legal23": 102.3,
    "sites23": 113.3,
    "jobs23": 1630.2,
    "women23": 652.3,
    "pop20": 66444864,
    "share20": 4.71,
    "share10": 4.9
  },
  "吉林": {
    "gdp": 14973.9,
    "growth": 5,
    "income": 32881,
    "spend": 24074,
    "trade": 229.1,
    "rev": 105.6,
    "parcels": 115173.1,
    "parcelGrowth": 14.5,
    "incomeGrowth": 5,
    "retailGrowth": 3.9,
    "spendGrowth": 4.1,
    "tradeGrowth": -7.6,
    "exports": 106.1,
    "exportGrowth": 11.4,
    "imports": 123,
    "importGrowth": -19.5,
    "parcelYield": 9.1688,
    "legal23": 34.6,
    "sites23": 39.1,
    "jobs23": 477.4,
    "women23": 195.9,
    "pop20": 24073453,
    "share20": 1.71,
    "share10": 2.05
  },
  "安徽": {
    "gdp": 52989,
    "growth": 5.5,
    "income": 38755,
    "spend": 26022,
    "trade": 1416.9,
    "rev": 377.4,
    "parcels": 757811,
    "parcelGrowth": 20.8,
    "incomeGrowth": 5.4,
    "retailGrowth": 4.2,
    "spendGrowth": 4.1,
    "tradeGrowth": 16.6,
    "exports": 953.9,
    "exportGrowth": 17.2,
    "imports": 463,
    "importGrowth": 15.6,
    "parcelYield": 4.9801,
    "legal23": 132.9,
    "sites23": 146.8,
    "jobs23": 1773.9,
    "women23": 668.0,
    "pop20": 61027171,
    "share20": 4.32,
    "share10": 4.44
  },
  "甘肃": {
    "gdp": 13697.5,
    "growth": 5.8,
    "income": 28224,
    "spend": 20781,
    "trade": 99.5,
    "rev": 73.8,
    "parcels": 56611.3,
    "parcelGrowth": 28.2,
    "incomeGrowth": 6.1,
    "retailGrowth": 2.5,
    "spendGrowth": 4.8,
    "tradeGrowth": 15.6,
    "exports": 25.7,
    "exportGrowth": 43.9,
    "imports": 73.8,
    "importGrowth": 8.1,
    "parcelYield": 13.0363,
    "legal23": 39.2,
    "sites23": 44.6,
    "jobs23": 465.4,
    "women23": 184.9,
    "pop20": 25019831,
    "share20": 1.77,
    "share10": 1.91
  },
  "北京": {
    "gdp": 52073.4,
    "growth": 5.4,
    "income": 89090,
    "spend": 50667,
    "trade": 4462,
    "rev": 320.1,
    "parcels": 274458.9,
    "parcelGrowth": 2,
    "incomeGrowth": 4.3,
    "retailGrowth": -2.9,
    "spendGrowth": 1.8,
    "tradeGrowth": -12,
    "exports": 878.8,
    "exportGrowth": 3.3,
    "imports": 3583.2,
    "importGrowth": -15.1,
    "parcelYield": 11.6629,
    "legal23": 117.9,
    "sites23": 127.0,
    "jobs23": 1313.6,
    "women23": 559.2,
    "pop20": 21893095,
    "share20": 1.55,
    "share10": 1.46
  },
  "海南": {
    "gdp": 8108.9,
    "growth": 4,
    "income": 36306,
    "spend": 27147,
    "trade": 386,
    "rev": 44.4,
    "parcels": 28729,
    "parcelGrowth": 14.6,
    "incomeGrowth": 4.2,
    "retailGrowth": 5,
    "spendGrowth": 4.8,
    "tradeGrowth": -1.2,
    "exports": 132.8,
    "exportGrowth": -11.1,
    "imports": 253.2,
    "importGrowth": 4.9,
    "parcelYield": 15.4548,
    "legal23": 17.4,
    "sites23": 19.2,
    "jobs23": 193.7,
    "women23": 84.6,
    "pop20": 10081232,
    "share20": 0.71,
    "share10": 0.65
  },
  "河北": {
    "gdp": 49305.2,
    "growth": 5.6,
    "income": 36439,
    "spend": 25464,
    "trade": 954,
    "rev": 682.1,
    "parcels": 1196174.6,
    "parcelGrowth": 25.4,
    "incomeGrowth": 5.1,
    "retailGrowth": 5.6,
    "spendGrowth": 5,
    "tradeGrowth": 10.4,
    "exports": 549.3,
    "exportGrowth": 4.9,
    "imports": 404.7,
    "importGrowth": 18.8,
    "parcelYield": 5.7023,
    "legal23": 149.5,
    "sites23": 161.6,
    "jobs23": 1693.8,
    "women23": 676.2,
    "pop20": 74610235,
    "share20": 5.28,
    "share10": 5.36
  },
  "宁夏": {
    "gdp": 5696.5,
    "growth": 5.3,
    "income": 35184,
    "spend": 23971,
    "trade": 29.3,
    "rev": 25.9,
    "parcels": 24681.7,
    "parcelGrowth": 35.6,
    "incomeGrowth": 5.5,
    "retailGrowth": 2.1,
    "spendGrowth": 4.8,
    "tradeGrowth": 2.8,
    "exports": 21.5,
    "exportGrowth": 1.6,
    "imports": 7.8,
    "importGrowth": 6.1,
    "parcelYield": 10.4936,
    "legal23": 11.3,
    "sites23": 12.9,
    "jobs23": 164.0,
    "women23": 68.5,
    "pop20": 7202654,
    "share20": 0.51,
    "share10": 0.47
  },
  "陕西": {
    "gdp": 36551.1,
    "growth": 5.1,
    "income": 35790,
    "spend": 24409,
    "trade": 752.3,
    "rev": 253.8,
    "parcels": 354769.9,
    "parcelGrowth": 38.6,
    "incomeGrowth": 5.6,
    "retailGrowth": 6,
    "spendGrowth": 5.2,
    "tradeGrowth": 17.9,
    "exports": 522.7,
    "exportGrowth": 21.4,
    "imports": 229.6,
    "importGrowth": 10.6,
    "parcelYield": 7.1539,
    "legal23": 88.9,
    "sites23": 96.7,
    "jobs23": 1103.5,
    "women23": 425.1,
    "pop20": 39528999,
    "share20": 2.8,
    "share10": 2.79
  },
  "青海": {
    "gdp": 4121.8,
    "growth": 4.1,
    "income": 31661,
    "spend": 22315,
    "trade": 9.9,
    "rev": 17.8,
    "parcels": 9130.4,
    "parcelGrowth": 30.3,
    "incomeGrowth": 5.1,
    "retailGrowth": 2,
    "spendGrowth": 5.2,
    "tradeGrowth": 17,
    "exports": 8.7,
    "exportGrowth": 41.3,
    "imports": 1.2,
    "importGrowth": -47.1,
    "parcelYield": 19.4953,
    "legal23": 9.8,
    "sites23": 11.0,
    "jobs23": 128.8,
    "women23": 51.2,
    "pop20": 5923957,
    "share20": 0.42,
    "share10": 0.42
  },
  "江西": {
    "gdp": 36020,
    "growth": 5.2,
    "income": 37846,
    "spend": 26094,
    "trade": 674.2,
    "rev": 272.4,
    "parcels": 421726.2,
    "parcelGrowth": 23.7,
    "incomeGrowth": 5.1,
    "retailGrowth": 4.7,
    "spendGrowth": 5.5,
    "tradeGrowth": 2.1,
    "exports": 433,
    "exportGrowth": 1.3,
    "imports": 241.2,
    "importGrowth": 3.7,
    "parcelYield": 6.4592,
    "legal23": 76.0,
    "sites23": 84.2,
    "jobs23": 1131.2,
    "women23": 462.9,
    "pop20": 45188635,
    "share20": 3.2,
    "share10": 3.33
  },
  "西藏": {
    "gdp": 3031.9,
    "growth": 7,
    "income": 33600,
    "spend": 20501,
    "trade": 11.9,
    "rev": 9.2,
    "parcels": 3754.5,
    "parcelGrowth": 23.2,
    "incomeGrowth": 7.1,
    "retailGrowth": 4.4,
    "spendGrowth": 8,
    "tradeGrowth": -33.3,
    "exports": 8.6,
    "exportGrowth": -46.1,
    "imports": 3.3,
    "importGrowth": 74.2,
    "parcelYield": 24.5039,
    "legal23": 8.7,
    "sites23": 9.9,
    "jobs23": 96.5,
    "women23": 34.4,
    "pop20": 3648100,
    "share20": 0.26,
    "share10": 0.22
  },
  "重庆": {
    "gdp": 33757.9,
    "growth": 5.3,
    "income": 41580,
    "spend": 28046,
    "trade": 1119.2,
    "rev": 174.7,
    "parcels": 246012.4,
    "parcelGrowth": 19.7,
    "incomeGrowth": 4.7,
    "retailGrowth": 3.1,
    "spendGrowth": 2.2,
    "tradeGrowth": 11.4,
    "exports": 781.1,
    "exportGrowth": 9.6,
    "imports": 338.1,
    "importGrowth": 15.8,
    "parcelYield": 7.1013,
    "legal23": 73.6,
    "sites23": 80.5,
    "jobs23": 1032.6,
    "women23": 410.6,
    "pop20": 32054159,
    "share20": 2.27,
    "share10": 2.15
  }
};
const POINTS = [
  {
    "name": "北京",
    "province": "北京",
    "rank": 6,
    "count": 845100.3,
    "coord": [
      116.4,
      39.9
    ],
    "revenue": 320.1,
    "revenueRank": 8
  },
  {
    "name": "天津",
    "province": "天津",
    "rank": 18,
    "count": 478590.1,
    "coord": [
      117.2,
      39.12
    ],
    "revenue": 197.1,
    "revenueRank": 14
  },
  {
    "name": "石家庄",
    "province": "河北",
    "rank": 21,
    "count": 440449,
    "coord": [
      114.52,
      38.05
    ],
    "revenue": 137.5,
    "revenueRank": 23
  },
  {
    "name": "太原",
    "province": "山西",
    "rank": null,
    "count": null,
    "coord": [
      112.55,
      37.87
    ]
  },
  {
    "name": "呼和浩特",
    "province": "内蒙古",
    "rank": null,
    "count": null,
    "coord": [
      111.73,
      40.83
    ]
  },
  {
    "name": "沈阳",
    "province": "辽宁",
    "rank": 28,
    "count": 334838.2,
    "coord": [
      123.43,
      41.8
    ],
    "revenue": 123.4,
    "revenueRank": 28
  },
  {
    "name": "长春",
    "province": "吉林",
    "rank": 50,
    "count": 184065.6,
    "coord": [
      125.32,
      43.9
    ],
    "revenue": 62.6,
    "revenueRank": 49
  },
  {
    "name": "哈尔滨",
    "province": "黑龙江",
    "rank": 44,
    "count": 231665.3,
    "coord": [
      126.53,
      45.8
    ],
    "revenue": 83.4,
    "revenueRank": 40
  },
  {
    "name": "上海",
    "province": "上海",
    "rank": 4,
    "count": 1152822.4,
    "coord": [
      121.47,
      31.23
    ],
    "revenue": 2713.3,
    "revenueRank": 1
  },
  {
    "name": "南京",
    "province": "江苏",
    "rank": 27,
    "count": 336789.3,
    "coord": [
      118.78,
      32.07
    ],
    "revenue": 125.9,
    "revenueRank": 26
  },
  {
    "name": "杭州",
    "province": "浙江",
    "rank": 7,
    "count": 796104,
    "coord": [
      120.15,
      30.28
    ],
    "revenue": 410.3,
    "revenueRank": 5
  },
  {
    "name": "合肥",
    "province": "安徽",
    "rank": 25,
    "count": 383391.5,
    "coord": [
      117.25,
      31.83
    ],
    "revenue": 133.1,
    "revenueRank": 25
  },
  {
    "name": "福州",
    "province": "福建",
    "rank": 38,
    "count": 246150.7,
    "coord": [
      119.3,
      26.08
    ],
    "revenue": 83.7,
    "revenueRank": 38
  },
  {
    "name": "南昌",
    "province": "江西",
    "rank": 36,
    "count": 257223.6,
    "coord": [
      115.85,
      28.68
    ],
    "revenue": 121.4,
    "revenueRank": 30
  },
  {
    "name": "济南",
    "province": "山东",
    "rank": 35,
    "count": 258293.2,
    "coord": [
      116.98,
      36.67
    ],
    "revenue": 116.6,
    "revenueRank": 31
  },
  {
    "name": "郑州",
    "province": "河南",
    "rank": 12,
    "count": 559709,
    "coord": [
      113.62,
      34.75
    ],
    "revenue": 234.5,
    "revenueRank": 10
  },
  {
    "name": "武汉",
    "province": "湖北",
    "rank": 13,
    "count": 547631.8,
    "coord": [
      114.3,
      30.6
    ],
    "revenue": 221.4,
    "revenueRank": 12
  },
  {
    "name": "长沙",
    "province": "湖南",
    "rank": 19,
    "count": 472437.8,
    "coord": [
      112.93,
      28.23
    ],
    "revenue": 152.1,
    "revenueRank": 20
  },
  {
    "name": "广州",
    "province": "广东",
    "rank": 1,
    "count": 2189848.6,
    "coord": [
      113.27,
      23.13
    ],
    "revenue": 905.5,
    "revenueRank": 2
  },
  {
    "name": "南宁",
    "province": "广西",
    "rank": 43,
    "count": 232639,
    "coord": [
      108.37,
      22.82
    ],
    "revenue": 82.3,
    "revenueRank": 41
  },
  {
    "name": "海口",
    "province": "海南",
    "rank": null,
    "count": null,
    "coord": [
      110.32,
      20.03
    ]
  },
  {
    "name": "重庆",
    "province": "重庆",
    "rank": 11,
    "count": 608954.5,
    "coord": [
      106.55,
      29.57
    ],
    "revenue": 174.7,
    "revenueRank": 16
  },
  {
    "name": "成都",
    "province": "四川",
    "rank": 9,
    "count": 698957.6,
    "coord": [
      104.07,
      30.67
    ],
    "revenue": 238.5,
    "revenueRank": 9
  },
  {
    "name": "贵阳",
    "province": "贵州",
    "rank": null,
    "count": null,
    "coord": [
      106.63,
      26.65
    ]
  },
  {
    "name": "昆明",
    "province": "云南",
    "rank": 45,
    "count": 230657,
    "coord": [
      102.72,
      25.05
    ],
    "revenue": 84.3,
    "revenueRank": 37
  },
  {
    "name": "拉萨",
    "province": "西藏",
    "rank": null,
    "count": null,
    "coord": [
      91.13,
      29.65
    ]
  },
  {
    "name": "西安",
    "province": "陕西",
    "rank": 17,
    "count": 486938.7,
    "coord": [
      108.93,
      34.27
    ],
    "revenue": 150.6,
    "revenueRank": 21
  },
  {
    "name": "兰州",
    "province": "甘肃",
    "rank": null,
    "count": null,
    "coord": [
      103.82,
      36.07
    ]
  },
  {
    "name": "西宁",
    "province": "青海",
    "rank": null,
    "count": null,
    "coord": [
      101.78,
      36.62
    ]
  },
  {
    "name": "银川",
    "province": "宁夏",
    "rank": null,
    "count": null,
    "coord": [
      106.28,
      38.47
    ]
  },
  {
    "name": "乌鲁木齐",
    "province": "新疆",
    "rank": null,
    "count": null,
    "coord": [
      87.6,
      43.8
    ]
  },
  {
    "name": "金华（义乌）",
    "province": "浙江",
    "rank": 2,
    "count": 2155310.1,
    "coord": [
      119.65,
      29.08
    ],
    "revenue": 447.4,
    "revenueRank": 4
  },
  {
    "name": "深圳",
    "province": "广东",
    "rank": 3,
    "count": 1201663.5,
    "coord": [
      114.05,
      22.55
    ],
    "revenue": 633.6,
    "revenueRank": 3
  },
  {
    "name": "东莞",
    "province": "广东",
    "rank": 5,
    "count": 862235,
    "coord": [
      113.75,
      23.05
    ],
    "revenue": 370.4,
    "revenueRank": 6
  },
  {
    "name": "苏州",
    "province": "江苏",
    "rank": 8,
    "count": 785371.4,
    "coord": [
      120.58,
      31.3
    ],
    "revenue": 341.5,
    "revenueRank": 7
  },
  {
    "name": "揭阳",
    "province": "广东",
    "rank": 10,
    "count": 679658.6,
    "coord": [
      116.37,
      23.55
    ],
    "revenue": 222.5,
    "revenueRank": 11
  },
  {
    "name": "汕头",
    "province": "广东",
    "rank": 14,
    "count": 530468.1,
    "coord": [
      116.68,
      23.35
    ],
    "revenue": 189.9,
    "revenueRank": 15
  },
  {
    "name": "佛山",
    "province": "广东",
    "rank": 15,
    "count": 495760.4,
    "coord": [
      113.12,
      23.02
    ],
    "revenue": 218.1,
    "revenueRank": 13
  },
  {
    "name": "泉州",
    "province": "福建",
    "rank": 16,
    "count": 486965.6,
    "coord": [
      118.67,
      24.88
    ],
    "revenue": 155.9,
    "revenueRank": 19
  },
  {
    "name": "温州",
    "province": "浙江",
    "rank": 20,
    "count": 440970.5,
    "coord": [
      120.7,
      28
    ],
    "revenue": 135.1,
    "revenueRank": 24
  },
  {
    "name": "保定",
    "province": "河北",
    "rank": 22,
    "count": 428076.5,
    "coord": [
      115.47,
      38.87
    ],
    "revenue": 144.1,
    "revenueRank": 22
  },
  {
    "name": "临沂",
    "province": "山东",
    "rank": 23,
    "count": 391505.4,
    "coord": [
      118.35,
      35.05
    ],
    "revenue": 106,
    "revenueRank": 34
  },
  {
    "name": "宁波",
    "province": "浙江",
    "rank": 24,
    "count": 386531.9,
    "coord": null,
    "revenue": 158,
    "revenueRank": 18
  },
  {
    "name": "青岛",
    "province": "山东",
    "rank": 26,
    "count": 338509.3,
    "coord": [
      120.38,
      36.07
    ],
    "revenue": 125.6,
    "revenueRank": 27
  },
  {
    "name": "廊坊",
    "province": "河北",
    "rank": 29,
    "count": 323776.7,
    "coord": [
      116.7,
      39.52
    ],
    "revenue": 122.9,
    "revenueRank": 29
  },
  {
    "name": "嘉兴",
    "province": "浙江",
    "rank": 30,
    "count": 316541.1,
    "coord": [
      120.75,
      30.75
    ],
    "revenue": 161.4,
    "revenueRank": 17
  },
  {
    "name": "南通",
    "province": "江苏",
    "rank": 31,
    "count": 307325.1,
    "coord": [
      120.88,
      31.98
    ],
    "revenue": 91,
    "revenueRank": 36
  },
  {
    "name": "台州",
    "province": "浙江",
    "rank": 32,
    "count": 288143.5,
    "coord": [
      121.43,
      28.68
    ],
    "revenue": 79.9,
    "revenueRank": 42
  },
  {
    "name": "中山",
    "province": "广东",
    "rank": 33,
    "count": 283982.3,
    "coord": [
      121.63,
      38.92
    ],
    "revenue": 111.6,
    "revenueRank": 32
  },
  {
    "name": "绍兴",
    "province": "浙江",
    "rank": 34,
    "count": 260848,
    "coord": [
      120.47,
      30.08
    ],
    "revenue": 69.4,
    "revenueRank": 46
  },
  {
    "name": "无锡",
    "province": "江苏",
    "rank": 37,
    "count": 247611.1,
    "coord": [
      120.3,
      31.57
    ],
    "revenue": 109.6,
    "revenueRank": 33
  },
  {
    "name": "商丘",
    "province": "河南",
    "rank": 39,
    "count": 241764.4,
    "coord": [
      115.65,
      34.45
    ],
    "revenue": 67.2,
    "revenueRank": 47
  },
  {
    "name": "邢台",
    "province": "河北",
    "rank": 40,
    "count": 238105.1,
    "coord": [
      114.48,
      37.07
    ],
    "revenue": 71.7,
    "revenueRank": 43
  },
  {
    "name": "徐州",
    "province": "江苏",
    "rank": 41,
    "count": 236955.6,
    "coord": [
      117.18,
      34.27
    ],
    "revenue": 66.1,
    "revenueRank": 48
  },
  {
    "name": "惠州",
    "province": "广东",
    "rank": 42,
    "count": 235091.1,
    "coord": [
      114.42,
      23.12
    ],
    "revenue": 83.7,
    "revenueRank": 39
  },
  {
    "name": "潍坊",
    "province": "山东",
    "rank": 46,
    "count": 209823.1,
    "coord": [
      119.15,
      36.7
    ],
    "revenue": 60.1,
    "revenueRank": 50
  },
  {
    "name": "咸阳",
    "province": "陕西",
    "rank": 47,
    "count": 196256.6,
    "coord": [
      108.7,
      34.33
    ]
  },
  {
    "name": "沧州",
    "province": "河北",
    "rank": 48,
    "count": 190954.1,
    "coord": [
      116.83,
      38.3
    ],
    "revenue": 70.3,
    "revenueRank": 45
  },
  {
    "name": "厦门",
    "province": "福建",
    "rank": 49,
    "count": 189683.2,
    "coord": [
      118.08,
      24.48
    ],
    "revenue": 100.4,
    "revenueRank": 35
  },
  {
    "name": "常州",
    "province": "江苏",
    "coord": null,
    "revenue": 71.1,
    "revenueRank": 44
  }
];
const METRICS = {
  "gdp": [
    "地区生产总值",
    "万亿元",
    10000,
    2
  ],
  "growth": [
    "GDP 实际增速",
    "%",
    1,
    1
  ],
  "income": [
    "人均可支配收入",
    "元",
    1,
    0
  ],
  "spend": [
    "人均消费支出",
    "元",
    1,
    0
  ],
  "trade": [
    "货物进出口总额",
    "亿美元",
    1,
    1
  ],
  "parcels": [
    "快递业务量",
    "亿件",
    10000,
    2
  ],
  "parcelGrowth": [
    "快递业务量增速",
    "%",
    1,
    1
  ],
  "rev": [
    "快递业务收入",
    "亿元",
    1,
    1
  ],
  "retailGrowth": [
    "社会消费品零售总额增速",
    "%",
    1,
    1
  ],
  "incomeGrowth": [
    "人均可支配收入增速",
    "%",
    1,
    1
  ],
  "spendGrowth": [
    "人均消费支出增速",
    "%",
    1,
    1
  ],
  "exports": [
    "货物出口额",
    "亿美元",
    1,
    1
  ],
  "exportGrowth": [
    "货物出口增速",
    "%",
    1,
    1
  ],
  "imports": [
    "货物进口额",
    "亿美元",
    1,
    1
  ],
  "importGrowth": [
    "货物进口增速",
    "%",
    1,
    1
  ],
  "tradeGrowth": [
    "货物进出口增速",
    "%",
    1,
    1
  ],
  "parcelYield": [
    "快递单件业务收入",
    "元/件",
    1,
    2
  ],
  "pop20": [
    "常住人口 · 2020",
    "万人",
    10000,
    2
  ],
  "share10": [
    "全国人口占比 · 2010",
    "%",
    1,
    2
  ],
  "share20": [
    "全国人口占比 · 2020",
    "%",
    1,
    2
  ],
  "legal23": [
    "二三产业法人单位 · 2023",
    "万个",
    1,
    1
  ],
  "sites23": [
    "产业活动单位 · 2023",
    "万个",
    1,
    1
  ],
  "jobs23": [
    "法人单位从业人员 · 2023",
    "万人",
    1,
    1
  ],
  "women23": [
    "其中女性从业人员 · 2023",
    "万人",
    1,
    1
  ]
};
const CAPITALS = {"北京":"北京","天津":"天津","河北":"石家庄","山西":"太原","内蒙古":"呼和浩特","辽宁":"沈阳","吉林":"长春","黑龙江":"哈尔滨","上海":"上海","江苏":"南京","浙江":"杭州","安徽":"合肥","福建":"福州","江西":"南昌","山东":"济南","河南":"郑州","湖北":"武汉","湖南":"长沙","广东":"广州","广西":"南宁","海南":"海口","重庆":"重庆","四川":"成都","贵州":"贵阳","云南":"昆明","西藏":"拉萨","陕西":"西安","甘肃":"兰州","青海":"西宁","宁夏":"银川","新疆":"乌鲁木齐"};

Object.assign(METRICS,{"primary24":["第一产业增加值 · 2024","亿元",1,0],"primaryShare24":["第一产业增加值占比 · 2024","%",1,2],"secondary24":["第二产业增加值 · 2024","亿元",1,0],"secondaryShare24":["第二产业增加值占比 · 2024","%",1,2],"tertiary24":["第三产业增加值 · 2024","亿元",1,0],"tertiaryShare24":["第三产业增加值占比 · 2024","%",1,2]});
Object.assign(REGIONS["广东"],{"primary24":5837,"primaryShare24":4.121,"secondary24":54365,"secondaryShare24":38.384,"tertiary24":81431,"tertiaryShare24":57.494});
Object.assign(REGIONS["辽宁"],{"primary24":2566,"primaryShare24":7.868,"secondary24":11503,"secondaryShare24":35.271,"tertiary24":18544,"tertiaryShare24":56.861});
Object.assign(REGIONS["江苏"],{"primary24":5245,"primaryShare24":3.828,"secondary24":59180,"secondaryShare24":43.195,"tertiary24":72583,"tertiaryShare24":52.977});
Object.assign(REGIONS["云南"],{"primary24":4193,"primaryShare24":13.297,"secondary24":10330,"secondaryShare24":32.758,"tertiary24":17011,"tertiaryShare24":53.945});
Object.assign(REGIONS["山东"],{"primary24":6617,"primaryShare24":6.713,"secondary24":39609,"secondaryShare24":40.185,"tertiary24":52340,"tertiaryShare24":53.101});
Object.assign(REGIONS["广西"],{"primary24":4752,"primaryShare24":16.587,"secondary24":9301,"secondaryShare24":32.465,"tertiary24":14597,"tertiaryShare24":50.951});
Object.assign(REGIONS["浙江"],{"primary24":2586,"primaryShare24":2.869,"secondary24":34783,"secondaryShare24":38.592,"tertiary24":52761,"tertiaryShare24":58.538});
Object.assign(REGIONS["内蒙古"],{"primary24":2873,"primaryShare24":10.918,"secondary24":11604,"secondaryShare24":44.097,"tertiary24":11838,"tertiaryShare24":44.986});
Object.assign(REGIONS["四川"],{"primary24":5620,"primaryShare24":8.687,"secondary24":22817,"secondaryShare24":35.267,"tertiary24":36260,"tertiaryShare24":56.046});
Object.assign(REGIONS["山西"],{"primary24":1392,"primaryShare24":5.46,"secondary24":11021,"secondaryShare24":43.228,"tertiary24":13081,"tertiaryShare24":51.308});
Object.assign(REGIONS["河南"],{"primary24":5491,"primaryShare24":8.635,"secondary24":24346,"secondaryShare24":38.286,"tertiary24":33752,"tertiaryShare24":53.078});
Object.assign(REGIONS["贵州"],{"primary24":2972,"primaryShare24":13.112,"secondary24":7098,"secondaryShare24":31.314,"tertiary24":12598,"tertiaryShare24":55.579});
Object.assign(REGIONS["湖北"],{"primary24":5462,"primaryShare24":9.101,"secondary24":21574,"secondaryShare24":35.949,"tertiary24":32977,"tertiaryShare24":54.95});
Object.assign(REGIONS["新疆"],{"primary24":2572,"primaryShare24":12.526,"secondary24":8136,"secondaryShare24":39.622,"tertiary24":9826,"tertiaryShare24":47.852});
Object.assign(REGIONS["福建"],{"primary24":3288,"primaryShare24":5.692,"secondary24":24713,"secondaryShare24":42.785,"tertiary24":29760,"tertiaryShare24":51.523});
Object.assign(REGIONS["天津"],{"primary24":284,"primaryShare24":1.576,"secondary24":6214,"secondaryShare24":34.476,"tertiary24":11526,"tertiaryShare24":63.948});
Object.assign(REGIONS["上海"],{"primary24":100,"primaryShare24":0.185,"secondary24":11638,"secondaryShare24":21.581,"tertiary24":42189,"tertiaryShare24":78.234});
Object.assign(REGIONS["黑龙江"],{"primary24":3203,"primaryShare24":19.439,"secondary24":4147,"secondaryShare24":25.168,"tertiary24":9126,"tertiaryShare24":55.386});
Object.assign(REGIONS["湖南"],{"primary24":4900,"primaryShare24":9.205,"secondary24":19535,"secondaryShare24":36.699,"tertiary24":28797,"tertiaryShare24":54.098});
Object.assign(REGIONS["吉林"],{"primary24":1590,"primaryShare24":11.072,"secondary24":4578,"secondaryShare24":31.878,"tertiary24":8194,"tertiaryShare24":57.057});
Object.assign(REGIONS["安徽"],{"primary24":3566,"primaryShare24":7.044,"secondary24":19607,"secondaryShare24":38.73,"tertiary24":27452,"tertiaryShare24":54.226});
Object.assign(REGIONS["甘肃"],{"primary24":1622,"primaryShare24":12.474,"secondary24":4436,"secondaryShare24":34.115,"tertiary24":6945,"tertiaryShare24":53.411});
Object.assign(REGIONS["北京"],{"primary24":116,"primaryShare24":0.233,"secondary24":7227,"secondaryShare24":14.5,"tertiary24":42500,"tertiaryShare24":85.268});
Object.assign(REGIONS["海南"],{"primary24":1628,"primaryShare24":20.514,"secondary24":1498,"secondaryShare24":18.876,"tertiary24":4810,"tertiaryShare24":60.61});
Object.assign(REGIONS["河北"],{"primary24":4522,"primaryShare24":9.515,"secondary24":17470,"secondaryShare24":36.758,"tertiary24":25534,"tertiaryShare24":53.725});
Object.assign(REGIONS["宁夏"],{"primary24":451,"primaryShare24":8.196,"secondary24":2335,"secondaryShare24":42.431,"tertiary24":2716,"tertiaryShare24":49.355});
Object.assign(REGIONS["陕西"],{"primary24":2622,"primaryShare24":7.378,"secondary24":14519,"secondaryShare24":40.854,"tertiary24":18398,"tertiaryShare24":51.768});
Object.assign(REGIONS["青海"],{"primary24":359,"primaryShare24":9.086,"secondary24":1662,"secondaryShare24":42.065,"tertiary24":1929,"tertiaryShare24":48.823});
Object.assign(REGIONS["江西"],{"primary24":2605,"primaryShare24":7.617,"secondary24":13689,"secondaryShare24":40.024,"tertiary24":17909,"tertiaryShare24":52.362});
Object.assign(REGIONS["西藏"],{"primary24":248,"primaryShare24":8.969,"secondary24":1016,"secondaryShare24":36.745,"tertiary24":1501,"tertiaryShare24":54.286});
Object.assign(REGIONS["重庆"],{"primary24":2136,"primaryShare24":6.635,"secondary24":11691,"secondaryShare24":36.315,"tertiary24":18367,"tertiaryShare24":57.053});
Object.assign(METRICS,{"child20":["0–14 岁人口占比","%",1,2],"adult20":["15–59 岁人口占比","%",1,2],"senior20":["60 岁及以上人口占比","%",1,2],"elder20":["其中 65 岁及以上人口占比","%",1,2]});
Object.assign(REGIONS["北京"],{"child20":11.84,"adult20":68.53,"senior20":19.63,"elder20":13.3});
Object.assign(REGIONS["天津"],{"child20":13.47,"adult20":64.87,"senior20":21.66,"elder20":14.75});
Object.assign(REGIONS["河北"],{"child20":20.22,"adult20":59.92,"senior20":19.85,"elder20":13.92});
Object.assign(REGIONS["山西"],{"child20":16.35,"adult20":64.72,"senior20":18.92,"elder20":12.9});
Object.assign(REGIONS["内蒙古"],{"child20":14.04,"adult20":66.17,"senior20":19.78,"elder20":13.05});
Object.assign(REGIONS["辽宁"],{"child20":11.12,"adult20":63.16,"senior20":25.72,"elder20":17.42});
Object.assign(REGIONS["吉林"],{"child20":11.71,"adult20":65.23,"senior20":23.06,"elder20":15.61});
Object.assign(REGIONS["黑龙江"],{"child20":10.32,"adult20":66.46,"senior20":23.22,"elder20":15.61});
Object.assign(REGIONS["上海"],{"child20":9.8,"adult20":66.82,"senior20":23.38,"elder20":16.28});
Object.assign(REGIONS["江苏"],{"child20":15.21,"adult20":62.95,"senior20":21.84,"elder20":16.2});
Object.assign(REGIONS["浙江"],{"child20":13.45,"adult20":67.86,"senior20":18.7,"elder20":13.27});
Object.assign(REGIONS["安徽"],{"child20":19.24,"adult20":61.96,"senior20":18.79,"elder20":15.01});
Object.assign(REGIONS["福建"],{"child20":19.32,"adult20":64.7,"senior20":15.98,"elder20":11.1});
Object.assign(REGIONS["江西"],{"child20":21.96,"adult20":61.17,"senior20":16.87,"elder20":11.89});
Object.assign(REGIONS["山东"],{"child20":18.78,"adult20":60.32,"senior20":20.9,"elder20":15.13});
Object.assign(REGIONS["河南"],{"child20":23.14,"adult20":58.79,"senior20":18.08,"elder20":13.49});
Object.assign(REGIONS["湖北"],{"child20":16.31,"adult20":63.26,"senior20":20.42,"elder20":14.59});
Object.assign(REGIONS["湖南"],{"child20":19.52,"adult20":60.6,"senior20":19.88,"elder20":14.81});
Object.assign(REGIONS["广东"],{"child20":18.85,"adult20":68.8,"senior20":12.35,"elder20":8.58});
Object.assign(REGIONS["广西"],{"child20":23.63,"adult20":59.69,"senior20":16.69,"elder20":12.2});
Object.assign(REGIONS["海南"],{"child20":19.97,"adult20":65.38,"senior20":14.65,"elder20":10.43});
Object.assign(REGIONS["重庆"],{"child20":15.91,"adult20":62.22,"senior20":21.87,"elder20":17.08});
Object.assign(REGIONS["四川"],{"child20":16.1,"adult20":62.19,"senior20":21.71,"elder20":16.93});
Object.assign(REGIONS["贵州"],{"child20":23.97,"adult20":60.65,"senior20":15.38,"elder20":11.56});
Object.assign(REGIONS["云南"],{"child20":19.57,"adult20":65.52,"senior20":14.91,"elder20":10.75});
Object.assign(REGIONS["西藏"],{"child20":24.53,"adult20":66.95,"senior20":8.52,"elder20":5.67});
Object.assign(REGIONS["陕西"],{"child20":17.33,"adult20":63.46,"senior20":19.2,"elder20":13.32});
Object.assign(REGIONS["甘肃"],{"child20":19.4,"adult20":63.57,"senior20":17.03,"elder20":12.58});
Object.assign(REGIONS["青海"],{"child20":20.81,"adult20":67.04,"senior20":12.14,"elder20":8.68});
Object.assign(REGIONS["宁夏"],{"child20":20.38,"adult20":66.09,"senior20":13.52,"elder20":9.62});
Object.assign(REGIONS["新疆"],{"child20":22.46,"adult20":66.26,"senior20":11.28,"elder20":7.76});