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
    "parcelYield": 6.5249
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
    "parcelYield": 7.885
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
    "parcelYield": 6.8652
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
    "parcelYield": 8.5856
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
    "parcelYield": 6.2709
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
    "parcelYield": 7.4917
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
    "parcelYield": 4.485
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
    "parcelYield": 11.7823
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
    "parcelYield": 7.6182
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
    "parcelYield": 7.4883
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
    "parcelYield": 5.2376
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
    "parcelYield": 8.9657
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
    "parcelYield": 6.2108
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
    "parcelYield": 13.9394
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
    "parcelYield": 6.8363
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
    "parcelYield": 8.9158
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
    "parcelYield": 48.7534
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
    "parcelYield": 9.1641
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
    "parcelYield": 5.6454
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
    "parcelYield": 9.1688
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
    "parcelYield": 4.9801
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
    "parcelYield": 13.0363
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
    "parcelYield": 11.6629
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
    "parcelYield": 15.4548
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
    "parcelYield": 5.7023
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
    "parcelYield": 10.4936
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
    "parcelYield": 7.1539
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
    "parcelYield": 19.4953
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
    "parcelYield": 6.4592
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
    "parcelYield": 24.5039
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
    "parcelYield": 7.1013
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
    ]
  },
  {
    "name": "天津",
    "province": "天津",
    "rank": 18,
    "count": 478590.1,
    "coord": [
      117.2,
      39.12
    ]
  },
  {
    "name": "石家庄",
    "province": "河北",
    "rank": 21,
    "count": 440449,
    "coord": [
      114.52,
      38.05
    ]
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
    ]
  },
  {
    "name": "长春",
    "province": "吉林",
    "rank": 50,
    "count": 184065.6,
    "coord": [
      125.32,
      43.9
    ]
  },
  {
    "name": "哈尔滨",
    "province": "黑龙江",
    "rank": 44,
    "count": 231665.3,
    "coord": [
      126.53,
      45.8
    ]
  },
  {
    "name": "上海",
    "province": "上海",
    "rank": 4,
    "count": 1152822.4,
    "coord": [
      121.47,
      31.23
    ]
  },
  {
    "name": "南京",
    "province": "江苏",
    "rank": 27,
    "count": 336789.3,
    "coord": [
      118.78,
      32.07
    ]
  },
  {
    "name": "杭州",
    "province": "浙江",
    "rank": 7,
    "count": 796104,
    "coord": [
      120.15,
      30.28
    ]
  },
  {
    "name": "合肥",
    "province": "安徽",
    "rank": 25,
    "count": 383391.5,
    "coord": [
      117.25,
      31.83
    ]
  },
  {
    "name": "福州",
    "province": "福建",
    "rank": 38,
    "count": 246150.7,
    "coord": [
      119.3,
      26.08
    ]
  },
  {
    "name": "南昌",
    "province": "江西",
    "rank": 36,
    "count": 257223.6,
    "coord": [
      115.85,
      28.68
    ]
  },
  {
    "name": "济南",
    "province": "山东",
    "rank": 35,
    "count": 258293.2,
    "coord": [
      116.98,
      36.67
    ]
  },
  {
    "name": "郑州",
    "province": "河南",
    "rank": 12,
    "count": 559709,
    "coord": [
      113.62,
      34.75
    ]
  },
  {
    "name": "武汉",
    "province": "湖北",
    "rank": 13,
    "count": 547631.8,
    "coord": [
      114.3,
      30.6
    ]
  },
  {
    "name": "长沙",
    "province": "湖南",
    "rank": 19,
    "count": 472437.8,
    "coord": [
      112.93,
      28.23
    ]
  },
  {
    "name": "广州",
    "province": "广东",
    "rank": 1,
    "count": 2189848.6,
    "coord": [
      113.27,
      23.13
    ]
  },
  {
    "name": "南宁",
    "province": "广西",
    "rank": 43,
    "count": 232639,
    "coord": [
      108.37,
      22.82
    ]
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
    ]
  },
  {
    "name": "成都",
    "province": "四川",
    "rank": 9,
    "count": 698957.6,
    "coord": [
      104.07,
      30.67
    ]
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
    ]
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
    ]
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
    ]
  },
  {
    "name": "深圳",
    "province": "广东",
    "rank": 3,
    "count": 1201663.5,
    "coord": [
      114.05,
      22.55
    ]
  },
  {
    "name": "东莞",
    "province": "广东",
    "rank": 5,
    "count": 862235,
    "coord": [
      113.75,
      23.05
    ]
  },
  {
    "name": "苏州",
    "province": "江苏",
    "rank": 8,
    "count": 785371.4,
    "coord": [
      120.58,
      31.3
    ]
  },
  {
    "name": "揭阳",
    "province": "广东",
    "rank": 10,
    "count": 679658.6,
    "coord": [
      116.37,
      23.55
    ]
  },
  {
    "name": "汕头",
    "province": "广东",
    "rank": 14,
    "count": 530468.1,
    "coord": [
      116.68,
      23.35
    ]
  },
  {
    "name": "佛山",
    "province": "广东",
    "rank": 15,
    "count": 495760.4,
    "coord": [
      113.12,
      23.02
    ]
  },
  {
    "name": "泉州",
    "province": "福建",
    "rank": 16,
    "count": 486965.6,
    "coord": [
      118.67,
      24.88
    ]
  },
  {
    "name": "温州",
    "province": "浙江",
    "rank": 20,
    "count": 440970.5,
    "coord": [
      120.7,
      28
    ]
  },
  {
    "name": "保定",
    "province": "河北",
    "rank": 22,
    "count": 428076.5,
    "coord": [
      115.47,
      38.87
    ]
  },
  {
    "name": "临沂",
    "province": "山东",
    "rank": 23,
    "count": 391505.4,
    "coord": [
      118.35,
      35.05
    ]
  },
  {
    "name": "宁波",
    "province": "浙江",
    "rank": 24,
    "count": 386531.9,
    "coord": null
  },
  {
    "name": "青岛",
    "province": "山东",
    "rank": 26,
    "count": 338509.3,
    "coord": [
      120.38,
      36.07
    ]
  },
  {
    "name": "廊坊",
    "province": "河北",
    "rank": 29,
    "count": 323776.7,
    "coord": [
      116.7,
      39.52
    ]
  },
  {
    "name": "嘉兴",
    "province": "浙江",
    "rank": 30,
    "count": 316541.1,
    "coord": [
      120.75,
      30.75
    ]
  },
  {
    "name": "南通",
    "province": "江苏",
    "rank": 31,
    "count": 307325.1,
    "coord": [
      120.88,
      31.98
    ]
  },
  {
    "name": "台州",
    "province": "浙江",
    "rank": 32,
    "count": 288143.5,
    "coord": [
      121.43,
      28.68
    ]
  },
  {
    "name": "中山",
    "province": "广东",
    "rank": 33,
    "count": 283982.3,
    "coord": [
      121.63,
      38.92
    ]
  },
  {
    "name": "绍兴",
    "province": "浙江",
    "rank": 34,
    "count": 260848,
    "coord": [
      120.47,
      30.08
    ]
  },
  {
    "name": "无锡",
    "province": "江苏",
    "rank": 37,
    "count": 247611.1,
    "coord": [
      120.3,
      31.57
    ]
  },
  {
    "name": "商丘",
    "province": "河南",
    "rank": 39,
    "count": 241764.4,
    "coord": [
      115.65,
      34.45
    ]
  },
  {
    "name": "邢台",
    "province": "河北",
    "rank": 40,
    "count": 238105.1,
    "coord": [
      114.48,
      37.07
    ]
  },
  {
    "name": "徐州",
    "province": "江苏",
    "rank": 41,
    "count": 236955.6,
    "coord": [
      117.18,
      34.27
    ]
  },
  {
    "name": "惠州",
    "province": "广东",
    "rank": 42,
    "count": 235091.1,
    "coord": [
      114.42,
      23.12
    ]
  },
  {
    "name": "潍坊",
    "province": "山东",
    "rank": 46,
    "count": 209823.1,
    "coord": [
      119.15,
      36.7
    ]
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
    ]
  },
  {
    "name": "厦门",
    "province": "福建",
    "rank": 49,
    "count": 189683.2,
    "coord": [
      118.08,
      24.48
    ]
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
  ]
};
const CAPITALS = {"北京":"北京","天津":"天津","河北":"石家庄","山西":"太原","内蒙古":"呼和浩特","辽宁":"沈阳","吉林":"长春","黑龙江":"哈尔滨","上海":"上海","江苏":"南京","浙江":"杭州","安徽":"合肥","福建":"福州","江西":"南昌","山东":"济南","河南":"郑州","湖北":"武汉","湖南":"长沙","广东":"广州","广西":"南宁","海南":"海口","重庆":"重庆","四川":"成都","贵州":"贵阳","云南":"昆明","西藏":"拉萨","陕西":"西安","甘肃":"兰州","青海":"西宁","宁夏":"银川","新疆":"乌鲁木齐"};
