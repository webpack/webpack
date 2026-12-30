## tokenizes: tokens

```
var[0,3] name[4,17] =[18,19] num[20,24] ,[24,25] name[30,43] =[44,45] num[46,48] *[49,50] name[51,64] ,[64,65] name[70,81] =[82,83] num[84,86] *[87,88] name[89,102] ,[102,103] name[108,124] =[125,126] ([127,128] num[128,131] *[132,133] num[134,137] +/-[138,139] num[140,142] )[142,143] *[144,145] num[146,148] *[149,150] name[151,162] ;[162,163] comment[166,234|168,234|166,168]// function[235,243] name[244,249] ([249,250] name[250,258] ,[258,259] name[260,267] )[267,268] {[269,270] return[275,281] ([282,283] ([283,284] name[284,292] %[293,294] name[295,302] )[302,303] +/-[304,305] name[306,313] )[313,314] %[315,316] name[317,324] ;[324,325] }[326,327] function[329,337] name[338,354] ([354,355] name[355,356] ,[356,357] name[358,359] ,[359,360] name[361,362] )[362,363] {[364,365] comment[370,424|372,424|370,372]// if[429,431] ([432,433] name[433,434] </>/<=/>=[435,436] num[437,440] &&[441,443] name[444,445] </>/<=/>=[446,448] num[449,450] )[450,451] {[452,453] comment[462,524|464,524|462,464]// return[533,539] new[540,543] name[544,548] ([548,549] name[549,550] +/-[551,552] num[553,556] ,[556,557] name[558,559] ,[559,560] name[561,562] )[562,563] +/-[564,565] name[566,582] ;[582,583] }[588,589] else[590,594] {[595,596] return[605,611] new[612,615] name[616,620] ([620,621] name[621,622] ,[622,623] name[624,625] ,[625,626] name[627,628] )[628,629] .[629,630] name[630,637] ([637,638] )[638,639] ;[639,640] }[645,646] }[647,648] function[650,658] name[659,673] ([673,674] name[674,675] ,[675,676] name[677,678] ,[678,679] name[680,681] )[681,682] {[683,684] comment[689,731|691,731|689,691]// if[736,738] ([739,740] name[740,741] </>/<=/>=[742,743] num[744,747] &&[748,750] name[751,752] </>/<=/>=[753,755] num[756,757] )[757,758] {[759,760] comment[769,831|771,831|769,771]// return[840,846] name[847,851] .[851,852] name[852,855] ([855,856] name[856,857] +/-[858,859] num[860,863] ,[863,864] name[865,866] ,[866,867] name[868,869] )[869,870] +/-[871,872] name[873,889] ;[889,890] }[895,896] else[897,901] {[902,903] return[912,918] name[919,923] .[923,924] name[924,927] ([927,928] name[928,929] ,[929,930] name[931,932] ,[932,933] name[934,935] )[935,936] ;[936,937] }[942,943] }[944,945] function[947,955] name[956,963] ([963,964] name[964,969] )[969,970] {[971,972] var[977,980] name[981,985] ,[985,986] name[987,998] ;[998,999] name[1004,1009] =[1010,1011] name[1012,1026] ([1026,1027] name[1027,1032] )[1032,1033] ;[1033,1034] if[1039,1041] ([1042,1043] name[1043,1048] ==/!=/===/!==[1049,1052] name[1053,1062] ||[1063,1065] name[1066,1071] ==/!=/===/!==[1072,1075] string[1076,1089|1077,1088]="millisecond" ||[1090,1092] !/~[1093,1094] this[1094,1098] .[1098,1099] name[1099,1106] ([1106,1107] )[1107,1108] )[1108,1109] {[1110,1111] return[1120,1126] this[1127,1131] ;[1131,1132] }[1137,1138] name[1144,1155] =[1156,1157] this[1158,1162] .[1162,1163] name[1163,1169] ?[1170,1171] name[1172,1186] :[1187,1188] name[1189,1205] ;[1205,1206] switch[1212,1218] ([1219,1220] name[1220,1225] )[1225,1226] {[1227,1228] case[1237,1241] string[1242,1248|1243,1247]="year" :[1248,1249] name[1262,1266] =[1267,1268] name[1269,1280] ([1280,1281] this[1281,1285] .[1285,1286] name[1286,1290] ([1290,1291] )[1291,1292] ,[1292,1293] num[1294,1295] ,[1295,1296] num[1297,1298] )[1298,1299] ;[1299,1300] break[1313,1318] ;[1318,1319] case[1328,1332] string[1333,1342|1334,1341]="quarter" :[1342,1343] name[1356,1360] =[1361,1362] name[1363,1374] ([1374,1375] this[1392,1396] .[1396,1397] name[1397,1401] ([1401,1402] )[1402,1403] ,[1403,1404] this[1421,1425] .[1425,1426] name[1426,1431] ([1431,1432] )[1432,1433] +/-[1434,1435] ([1436,1437] this[1437,1441] .[1441,1442] name[1442,1447] ([1447,1448] )[1448,1449] %[1450,1451] num[1452,1453] )[1453,1454] ,[1454,1455] num[1472,1473] )[1486,1487] ;[1487,1488] break[1501,1506] ;[1506,1507] case[1516,1520] string[1521,1528|1522,1527]="month" :[1528,1529] name[1542,1546] =[1547,1548] name[1549,1560] ([1560,1561] this[1561,1565] .[1565,1566] name[1566,1570] ([1570,1571] )[1571,1572] ,[1572,1573] this[1574,1578] .[1578,1579] name[1579,1584] ([1584,1585] )[1585,1586] ,[1586,1587] num[1588,1589] )[1589,1590] ;[1590,1591] break[1604,1609] ;[1609,1610] case[1619,1623] string[1624,1630|1625,1629]="week" :[1630,1631] name[1644,1648] =[1649,1650] name[1651,1662] ([1662,1663] this[1680,1684] .[1684,1685] name[1685,1689] ([1689,1690] )[1690,1691] ,[1691,1692] this[1709,1713] .[1713,1714] name[1714,1719] ([1719,1720] )[1720,1721] ,[1721,1722] this[1739,1743] .[1743,1744] name[1744,1748] ([1748,1749] )[1749,1750] +/-[1751,1752] this[1753,1757] .[1757,1758] name[1758,1765] ([1765,1766] )[1766,1767] )[1780,1781] ;[1781,1782] break[1795,1800] ;[1800,1801] case[1810,1814] string[1815,1824|1816,1823]="isoWeek" :[1824,1825] name[1838,1842] =[1843,1844] name[1845,1856] ([1856,1857] this[1874,1878] .[1878,1879] name[1879,1883] ([1883,1884] )[1884,1885] ,[1885,1886] this[1903,1907] .[1907,1908] name[1908,1913] ([1913,1914] )[1914,1915] ,[1915,1916] this[1933,1937] .[1937,1938] name[1938,1942] ([1942,1943] )[1943,1944] +/-[1945,1946] ([1947,1948] this[1948,1952] .[1952,1953] name[1953,1963] ([1963,1964] )[1964,1965] +/-[1966,1967] num[1968,1969] )[1969,1970] )[1983,1984] ;[1984,1985] break[1998,2003] ;[2003,2004] case[2013,2017] string[2018,2023|2019,2022]="day" :[2023,2024] case[2033,2037] string[2038,2044|2039,2043]="date" :[2044,2045] name[2058,2062] =[2063,2064] name[2065,2076] ([2076,2077] this[2077,2081] .[2081,2082] name[2082,2086] ([2086,2087] )[2087,2088] ,[2088,2089] this[2090,2094] .[2094,2095] name[2095,2100] ([2100,2101] )[2101,2102] ,[2102,2103] this[2104,2108] .[2108,2109] name[2109,2113] ([2113,2114] )[2114,2115] )[2115,2116] ;[2116,2117] break[2130,2135] ;[2135,2136] case[2145,2149] string[2150,2156|2151,2155]="hour" :[2156,2157] name[2170,2174] =[2175,2176] this[2177,2181] .[2181,2182] name[2182,2184] .[2184,2185] name[2185,2192] ([2192,2193] )[2193,2194] ;[2194,2195] name[2208,2212] _=[2213,2215] name[2216,2221] ([2221,2222] name[2239,2243] +/-[2244,2245] ([2246,2247] this[2247,2251] .[2251,2252] name[2252,2258] ?[2259,2260] num[2261,2262] :[2263,2264] this[2265,2269] .[2269,2270] name[2270,2279] ([2279,2280] )[2280,2281] *[2282,2283] name[2284,2297] )[2297,2298] ,[2298,2299] name[2316,2327] )[2340,2341] ;[2341,2342] break[2355,2360] ;[2360,2361] case[2370,2374] string[2375,2383|2376,2382]="minute" :[2383,2384] name[2397,2401] =[2402,2403] this[2404,2408] .[2408,2409] name[2409,2411] .[2411,2412] name[2412,2419] ([2419,2420] )[2420,2421] ;[2421,2422] name[2435,2439] _=[2440,2442] name[2443,2448] ([2448,2449] name[2449,2453] ,[2453,2454] name[2455,2468] )[2468,2469] ;[2469,2470] break[2483,2488] ;[2488,2489] case[2498,2502] string[2503,2511|2504,2510]="second" :[2511,2512] name[2525,2529] =[2530,2531] this[2532,2536] .[2536,2537] name[2537,2539] .[2539,2540] name[2540,2547] ([2547,2548] )[2548,2549] ;[2549,2550] name[2563,2567] _=[2568,2570] name[2571,2576] ([2576,2577] name[2577,2581] ,[2581,2582] name[2583,2596] )[2596,2597] ;[2597,2598] break[2611,2616] ;[2616,2617] }[2622,2623] this[2629,2633] .[2633,2634] name[2634,2636] .[2636,2637] name[2637,2644] ([2644,2645] name[2645,2649] )[2649,2650] ;[2650,2651] name[2656,2661] .[2661,2662] name[2662,2674] ([2674,2675] this[2675,2679] ,[2679,2680] true[2681,2685] )[2685,2686] ;[2686,2687] return[2692,2698] this[2699,2703] ;[2703,2704] }[2705,2706] function[2708,2716] name[2717,2722] ([2722,2723] name[2723,2728] )[2728,2729] {[2730,2731] var[2736,2739] name[2740,2744] ,[2744,2745] name[2746,2757] ;[2757,2758] name[2763,2768] =[2769,2770] name[2771,2785] ([2785,2786] name[2786,2791] )[2791,2792] ;[2792,2793] if[2798,2800] ([2801,2802] name[2802,2807] ==/!=/===/!==[2808,2811] name[2812,2821] ||[2822,2824] name[2825,2830] ==/!=/===/!==[2831,2834] string[2835,2848|2836,2847]="millisecond" ||[2849,2851] !/~[2852,2853] this[2853,2857] .[2857,2858] name[2858,2865] ([2865,2866] )[2866,2867] )[2867,2868] {[2869,2870] return[2879,2885] this[2886,2890] ;[2890,2891] }[2896,2897] name[2903,2914] =[2915,2916] this[2917,2921] .[2921,2922] name[2922,2928] ?[2929,2930] name[2931,2945] :[2946,2947] name[2948,2964] ;[2964,2965] switch[2971,2977] ([2978,2979] name[2979,2984] )[2984,2985] {[2986,2987] case[2996,3000] string[3001,3007|3002,3006]="year" :[3007,3008] name[3021,3025] =[3026,3027] name[3028,3039] ([3039,3040] this[3040,3044] .[3044,3045] name[3045,3049] ([3049,3050] )[3050,3051] +/-[3052,3053] num[3054,3055] ,[3055,3056] num[3057,3058] ,[3058,3059] num[3060,3061] )[3061,3062] +/-[3063,3064] num[3065,3066] ;[3066,3067] break[3080,3085] ;[3085,3086] case[3095,3099] string[3100,3109|3101,3108]="quarter" :[3109,3110] name[3123,3127] =[3128,3129] name[3146,3157] ([3157,3158] this[3179,3183] .[3183,3184] name[3184,3188] ([3188,3189] )[3189,3190] ,[3190,3191] this[3212,3216] .[3216,3217] name[3217,3222] ([3222,3223] )[3223,3224] +/-[3225,3226] ([3227,3228] this[3228,3232] .[3232,3233] name[3233,3238] ([3238,3239] )[3239,3240] %[3241,3242] num[3243,3244] )[3244,3245] +/-[3246,3247] num[3248,3249] ,[3249,3250] num[3271,3272] )[3289,3290] +/-[3291,3292] num[3293,3294] ;[3294,3295] break[3308,3313] ;[3313,3314] case[3323,3327] string[3328,3335|3329,3334]="month" :[3335,3336] name[3349,3353] =[3354,3355] name[3356,3367] ([3367,3368] this[3368,3372] .[3372,3373] name[3373,3377] ([3377,3378] )[3378,3379] ,[3379,3380] this[3381,3385] .[3385,3386] name[3386,3391] ([3391,3392] )[3392,3393] +/-[3394,3395] num[3396,3397] ,[3397,3398] num[3399,3400] )[3400,3401] +/-[3402,3403] num[3404,3405] ;[3405,3406] break[3419,3424] ;[3424,3425] case[3434,3438] string[3439,3445|3440,3444]="week" :[3445,3446] name[3459,3463] =[3464,3465] name[3482,3493] ([3493,3494] this[3515,3519] .[3519,3520] name[3520,3524] ([3524,3525] )[3525,3526] ,[3526,3527] this[3548,3552] .[3552,3553] name[3553,3558] ([3558,3559] )[3559,3560] ,[3560,3561] this[3582,3586] .[3586,3587] name[3587,3591] ([3591,3592] )[3592,3593] +/-[3594,3595] this[3596,3600] .[3600,3601] name[3601,3608] ([3608,3609] )[3609,3610] +/-[3611,3612] num[3613,3614] )[3631,3632] +/-[3633,3634] num[3635,3636] ;[3636,3637] break[3650,3655] ;[3655,3656] case[3665,3669] string[3670,3679|3671,3678]="isoWeek" :[3679,3680] name[3693,3697] =[3698,3699] name[3716,3727] ([3727,3728] this[3749,3753] .[3753,3754] name[3754,3758] ([3758,3759] )[3759,3760] ,[3760,3761] this[3782,3786] .[3786,3787] name[3787,3792] ([3792,3793] )[3793,3794] ,[3794,3795] this[3816,3820] .[3820,3821] name[3821,3825] ([3825,3826] )[3826,3827] +/-[3828,3829] ([3830,3831] this[3831,3835] .[3835,3836] name[3836,3846] ([3846,3847] )[3847,3848] +/-[3849,3850] num[3851,3852] )[3852,3853] +/-[3854,3855] num[3856,3857] )[3874,3875] +/-[3876,3877] num[3878,3879] ;[3879,3880] break[3893,3898] ;[3898,3899] case[3908,3912] string[3913,3918|3914,3917]="day" :[3918,3919] case[3928,3932] string[3933,3939|3934,3938]="date" :[3939,3940] name[3953,3957] =[3958,3959] name[3960,3971] ([3971,3972] this[3972,3976] .[3976,3977] name[3977,3981] ([3981,3982] )[3982,3983] ,[3983,3984] this[3985,3989] .[3989,3990] name[3990,3995] ([3995,3996] )[3996,3997] ,[3997,3998] this[3999,4003] .[4003,4004] name[4004,4008] ([4008,4009] )[4009,4010] +/-[4011,4012] num[4013,4014] )[4014,4015] +/-[4016,4017] num[4018,4019] ;[4019,4020] break[4033,4038] ;[4038,4039] case[4048,4052] string[4053,4059|4054,4058]="hour" :[4059,4060] name[4073,4077] =[4078,4079] this[4080,4084] .[4084,4085] name[4085,4087] .[4087,4088] name[4088,4095] ([4095,4096] )[4096,4097] ;[4097,4098] name[4111,4115] _=[4116,4118] name[4135,4146] +/-[4147,4148] name[4165,4170] ([4170,4171] name[4192,4196] +/-[4197,4198] ([4199,4200] this[4200,4204] .[4204,4205] name[4205,4211] ?[4212,4213] num[4214,4215] :[4216,4217] this[4218,4222] .[4222,4223] name[4223,4232] ([4232,4233] )[4233,4234] *[4235,4236] name[4237,4250] )[4250,4251] ,[4251,4252] name[4273,4284] )[4301,4302] +/-[4303,4304] num[4321,4322] ;[4322,4323] break[4336,4341] ;[4341,4342] case[4351,4355] string[4356,4364|4357,4363]="minute" :[4364,4365] name[4378,4382] =[4383,4384] this[4385,4389] .[4389,4390] name[4390,4392] .[4392,4393] name[4393,4400] ([4400,4401] )[4401,4402] ;[4402,4403] name[4416,4420] _=[4421,4423] name[4424,4437] +/-[4438,4439] name[4440,4445] ([4445,4446] name[4446,4450] ,[4450,4451] name[4452,4465] )[4465,4466] +/-[4467,4468] num[4469,4470] ;[4470,4471] break[4484,4489] ;[4489,4490] case[4499,4503] string[4504,4512|4505,4511]="second" :[4512,4513] name[4526,4530] =[4531,4532] this[4533,4537] .[4537,4538] name[4538,4540] .[4540,4541] name[4541,4548] ([4548,4549] )[4549,4550] ;[4550,4551] name[4564,4568] _=[4569,4571] name[4572,4585] +/-[4586,4587] name[4588,4593] ([4593,4594] name[4594,4598] ,[4598,4599] name[4600,4613] )[4613,4614] +/-[4615,4616] num[4617,4618] ;[4618,4619] break[4632,4637] ;[4637,4638] }[4643,4644] this[4650,4654] .[4654,4655] name[4655,4657] .[4657,4658] name[4658,4665] ([4665,4666] name[4666,4670] )[4670,4671] ;[4671,4672] name[4677,4682] .[4682,4683] name[4683,4695] ([4695,4696] this[4696,4700] ,[4700,4701] true[4702,4706] )[4706,4707] ;[4707,4708] return[4713,4719] this[4720,4724] ;[4724,4725] }[4726,4727] function[4729,4737] name[4738,4745] ([4745,4746] )[4746,4747] {[4748,4749] return[4754,4760] this[4761,4765] .[4765,4766] name[4766,4768] .[4768,4769] name[4769,4776] ([4776,4777] )[4777,4778] +/-[4779,4780] ([4781,4782] this[4782,4786] .[4786,4787] name[4787,4794] ||[4795,4797] num[4798,4799] )[4799,4800] *[4801,4802] num[4803,4808] ;[4808,4809] }[4810,4811] function[4813,4821] name[4822,4826] ([4826,4827] )[4827,4828] {[4829,4830] return[4835,4841] name[4842,4846] .[4846,4847] name[4847,4852] ([4852,4853] this[4853,4857] .[4857,4858] name[4858,4865] ([4865,4866] )[4866,4867] /[4868,4869] num[4870,4874] )[4874,4875] ;[4875,4876] }[4877,4878] function[4880,4888] name[4889,4895] ([4895,4896] )[4896,4897] {[4898,4899] return[4904,4910] new[4911,4914] name[4915,4919] ([4919,4920] this[4920,4924] .[4924,4925] name[4925,4932] ([4932,4933] )[4933,4934] )[4934,4935] ;[4935,4936] }[4937,4938] name[4941,4948] .[4948,4949] name[4949,4952] ([4952,4953] name[4953,4969] )[4969,4970] end=4971
```

## parses: tree

```
Program[0,4971] sourceType="module"
  body[0]: VariableDeclaration[0,163] kind="var"
    declarations[0]: VariableDeclarator[4,24]
      id: Identifier[4,17] name="MS_PER_SECOND"
      init: Literal[20,24] value=1000 raw="1000"
    declarations[1]: VariableDeclarator[30,64]
      id: Identifier[30,43] name="MS_PER_MINUTE"
      init: BinaryExpression[46,64] operator="*"
        left: Literal[46,48] value=60 raw="60"
        right: Identifier[51,64] name="MS_PER_SECOND"
    declarations[2]: VariableDeclarator[70,102]
      id: Identifier[70,81] name="MS_PER_HOUR"
      init: BinaryExpression[84,102] operator="*"
        left: Literal[84,86] value=60 raw="60"
        right: Identifier[89,102] name="MS_PER_MINUTE"
    declarations[3]: VariableDeclarator[108,162]
      id: Identifier[108,124] name="MS_PER_400_YEARS"
      init: BinaryExpression[127,162] operator="*"
        left: BinaryExpression[127,148] operator="*"
          left: BinaryExpression[128,142] operator="+"
            left: BinaryExpression[128,137] operator="*"
              left: Literal[128,131] value=365 raw="365"
              right: Literal[134,137] value=400 raw="400"
            right: Literal[140,142] value=97 raw="97"
          right: Literal[146,148] value=24 raw="24"
        right: Identifier[151,162] name="MS_PER_HOUR"
  body[1]: FunctionDeclaration[235,327]
    id: Identifier[244,249] name="mod$1"
    params[0]: Identifier[250,258] name="dividend"
    params[1]: Identifier[260,267] name="divisor"
    body: BlockStatement[269,327]
      body: ReturnStatement[275,325]
        argument: BinaryExpression[282,324] operator="%"
          left: BinaryExpression[283,313] operator="+"
            left: BinaryExpression[284,302] operator="%"
              left: Identifier[284,292] name="dividend"
              right: Identifier[295,302] name="divisor"
            right: Identifier[306,313] name="divisor"
          right: Identifier[317,324] name="divisor"
  body[2]: FunctionDeclaration[329,648]
    id: Identifier[338,354] name="localStartOfDate"
    params[0]: Identifier[355,356] name="y"
    params[1]: Identifier[358,359] name="m"
    params[2]: Identifier[361,362] name="d"
    body: BlockStatement[364,648]
      body: IfStatement[429,646]
        test: LogicalExpression[433,450] operator="&&"
          left: BinaryExpression[433,440] operator="<"
            left: Identifier[433,434] name="y"
            right: Literal[437,440] value=100 raw="100"
          right: BinaryExpression[444,450] operator=">="
            left: Identifier[444,445] name="y"
            right: Literal[449,450] value=0 raw="0"
        consequent: BlockStatement[452,589]
          body: ReturnStatement[533,583]
            argument: BinaryExpression[540,582] operator="-"
              left: NewExpression[540,563]
                callee: Identifier[544,548] name="Date"
                arguments[0]: BinaryExpression[549,556] operator="+"
                  left: Identifier[549,550] name="y"
                  right: Literal[553,556] value=400 raw="400"
                arguments[1]: Identifier[558,559] name="m"
                arguments[2]: Identifier[561,562] name="d"
              right: Identifier[566,582] name="MS_PER_400_YEARS"
        alternate: BlockStatement[595,646]
          body: ReturnStatement[605,640]
            argument: CallExpression[612,639]
              callee: MemberExpression[612,637]
                object: NewExpression[612,629]
                  callee: Identifier[616,620] name="Date"
                  arguments[0]: Identifier[621,622] name="y"
                  arguments[1]: Identifier[624,625] name="m"
                  arguments[2]: Identifier[627,628] name="d"
                property: Identifier[630,637] name="valueOf"
  body[3]: FunctionDeclaration[650,945]
    id: Identifier[659,673] name="utcStartOfDate"
    params[0]: Identifier[674,675] name="y"
    params[1]: Identifier[677,678] name="m"
    params[2]: Identifier[680,681] name="d"
    body: BlockStatement[683,945]
      body: IfStatement[736,943]
        test: LogicalExpression[740,757] operator="&&"
          left: BinaryExpression[740,747] operator="<"
            left: Identifier[740,741] name="y"
            right: Literal[744,747] value=100 raw="100"
          right: BinaryExpression[751,757] operator=">="
            left: Identifier[751,752] name="y"
            right: Literal[756,757] value=0 raw="0"
        consequent: BlockStatement[759,896]
          body: ReturnStatement[840,890]
            argument: BinaryExpression[847,889] operator="-"
              left: CallExpression[847,870]
                callee: MemberExpression[847,855]
                  object: Identifier[847,851] name="Date"
                  property: Identifier[852,855] name="UTC"
                arguments[0]: BinaryExpression[856,863] operator="+"
                  left: Identifier[856,857] name="y"
                  right: Literal[860,863] value=400 raw="400"
                arguments[1]: Identifier[865,866] name="m"
                arguments[2]: Identifier[868,869] name="d"
              right: Identifier[873,889] name="MS_PER_400_YEARS"
        alternate: BlockStatement[902,943]
          body: ReturnStatement[912,937]
            argument: CallExpression[919,936]
              callee: MemberExpression[919,927]
                object: Identifier[919,923] name="Date"
                property: Identifier[924,927] name="UTC"
              arguments[0]: Identifier[928,929] name="y"
              arguments[1]: Identifier[931,932] name="m"
              arguments[2]: Identifier[934,935] name="d"
  body[4]: FunctionDeclaration[947,2706]
    id: Identifier[956,963] name="startOf"
    params: Identifier[964,969] name="units"
    body: BlockStatement[971,2706]
      body[0]: VariableDeclaration[977,999] kind="var"
        declarations[0]: VariableDeclarator[981,985]
          id: Identifier[981,985] name="time"
        declarations[1]: VariableDeclarator[987,998]
          id: Identifier[987,998] name="startOfDate"
      body[1]: ExpressionStatement[1004,1034]
        expression: AssignmentExpression[1004,1033] operator="="
          left: Identifier[1004,1009] name="units"
          right: CallExpression[1012,1033]
            callee: Identifier[1012,1026] name="normalizeUnits"
            arguments: Identifier[1027,1032] name="units"
      body[2]: IfStatement[1039,1138]
        test: LogicalExpression[1043,1108] operator="||"
          left: LogicalExpression[1043,1089] operator="||"
            left: BinaryExpression[1043,1062] operator="==="
              left: Identifier[1043,1048] name="units"
              right: Identifier[1053,1062] name="undefined"
            right: BinaryExpression[1066,1089] operator="==="
              left: Identifier[1066,1071] name="units"
              right: Literal[1076,1089] value="millisecond" raw="'millisecond'"
          right: UnaryExpression[1093,1108] prefix operator="!"
            argument: CallExpression[1094,1108]
              callee: MemberExpression[1094,1106]
                object: ThisExpression[1094,1098]
                property: Identifier[1099,1106] name="isValid"
        consequent: BlockStatement[1110,1138]
          body: ReturnStatement[1120,1132]
            argument: ThisExpression[1127,1131]
      body[3]: ExpressionStatement[1144,1206]
        expression: AssignmentExpression[1144,1205] operator="="
          left: Identifier[1144,1155] name="startOfDate"
          right: ConditionalExpression[1158,1205]
            test: MemberExpression[1158,1169]
              object: ThisExpression[1158,1162]
              property: Identifier[1163,1169] name="_isUTC"
            consequent: Identifier[1172,1186] name="utcStartOfDate"
            alternate: Identifier[1189,1205] name="localStartOfDate"
      body[4]: SwitchStatement[1212,2623]
        discriminant: Identifier[1220,1225] name="units"
        cases[0]: SwitchCase[1237,1319]
          test: Literal[1242,1248] value="year" raw="'year'"
          consequent[0]: ExpressionStatement[1262,1300]
            expression: AssignmentExpression[1262,1299] operator="="
              left: Identifier[1262,1266] name="time"
              right: CallExpression[1269,1299]
                callee: Identifier[1269,1280] name="startOfDate"
                arguments[0]: CallExpression[1281,1292]
                  callee: MemberExpression[1281,1290]
                    object: ThisExpression[1281,1285]
                    property: Identifier[1286,1290] name="year"
                arguments[1]: Literal[1294,1295] value=0 raw="0"
                arguments[2]: Literal[1297,1298] value=1 raw="1"
          consequent[1]: BreakStatement[1313,1319]
        cases[1]: SwitchCase[1328,1507]
          test: Literal[1333,1342] value="quarter" raw="'quarter'"
          consequent[0]: ExpressionStatement[1356,1488]
            expression: AssignmentExpression[1356,1487] operator="="
              left: Identifier[1356,1360] name="time"
              right: CallExpression[1363,1487]
                callee: Identifier[1363,1374] name="startOfDate"
                arguments[0]: CallExpression[1392,1403]
                  callee: MemberExpression[1392,1401]
                    object: ThisExpression[1392,1396]
                    property: Identifier[1397,1401] name="year"
                arguments[1]: BinaryExpression[1421,1454] operator="-"
                  left: CallExpression[1421,1433]
                    callee: MemberExpression[1421,1431]
                      object: ThisExpression[1421,1425]
                      property: Identifier[1426,1431] name="month"
                  right: BinaryExpression[1437,1453] operator="%"
                    left: CallExpression[1437,1449]
                      callee: MemberExpression[1437,1447]
                        object: ThisExpression[1437,1441]
                        property: Identifier[1442,1447] name="month"
                    right: Literal[1452,1453] value=3 raw="3"
                arguments[2]: Literal[1472,1473] value=1 raw="1"
          consequent[1]: BreakStatement[1501,1507]
        cases[2]: SwitchCase[1516,1610]
          test: Literal[1521,1528] value="month" raw="'month'"
          consequent[0]: ExpressionStatement[1542,1591]
            expression: AssignmentExpression[1542,1590] operator="="
              left: Identifier[1542,1546] name="time"
              right: CallExpression[1549,1590]
                callee: Identifier[1549,1560] name="startOfDate"
                arguments[0]: CallExpression[1561,1572]
                  callee: MemberExpression[1561,1570]
                    object: ThisExpression[1561,1565]
                    property: Identifier[1566,1570] name="year"
                arguments[1]: CallExpression[1574,1586]
                  callee: MemberExpression[1574,1584]
                    object: ThisExpression[1574,1578]
                    property: Identifier[1579,1584] name="month"
                arguments[2]: Literal[1588,1589] value=1 raw="1"
          consequent[1]: BreakStatement[1604,1610]
        cases[3]: SwitchCase[1619,1801]
          test: Literal[1624,1630] value="week" raw="'week'"
          consequent[0]: ExpressionStatement[1644,1782]
            expression: AssignmentExpression[1644,1781] operator="="
              left: Identifier[1644,1648] name="time"
              right: CallExpression[1651,1781]
                callee: Identifier[1651,1662] name="startOfDate"
                arguments[0]: CallExpression[1680,1691]
                  callee: MemberExpression[1680,1689]
                    object: ThisExpression[1680,1684]
                    property: Identifier[1685,1689] name="year"
                arguments[1]: CallExpression[1709,1721]
                  callee: MemberExpression[1709,1719]
                    object: ThisExpression[1709,1713]
                    property: Identifier[1714,1719] name="month"
                arguments[2]: BinaryExpression[1739,1767] operator="-"
                  left: CallExpression[1739,1750]
                    callee: MemberExpression[1739,1748]
                      object: ThisExpression[1739,1743]
                      property: Identifier[1744,1748] name="date"
                  right: CallExpression[1753,1767]
                    callee: MemberExpression[1753,1765]
                      object: ThisExpression[1753,1757]
                      property: Identifier[1758,1765] name="weekday"
          consequent[1]: BreakStatement[1795,1801]
        cases[4]: SwitchCase[1810,2004]
          test: Literal[1815,1824] value="isoWeek" raw="'isoWeek'"
          consequent[0]: ExpressionStatement[1838,1985]
            expression: AssignmentExpression[1838,1984] operator="="
              left: Identifier[1838,1842] name="time"
              right: CallExpression[1845,1984]
                callee: Identifier[1845,1856] name="startOfDate"
                arguments[0]: CallExpression[1874,1885]
                  callee: MemberExpression[1874,1883]
                    object: ThisExpression[1874,1878]
                    property: Identifier[1879,1883] name="year"
                arguments[1]: CallExpression[1903,1915]
                  callee: MemberExpression[1903,1913]
                    object: ThisExpression[1903,1907]
                    property: Identifier[1908,1913] name="month"
                arguments[2]: BinaryExpression[1933,1970] operator="-"
                  left: CallExpression[1933,1944]
                    callee: MemberExpression[1933,1942]
                      object: ThisExpression[1933,1937]
                      property: Identifier[1938,1942] name="date"
                  right: BinaryExpression[1948,1969] operator="-"
                    left: CallExpression[1948,1965]
                      callee: MemberExpression[1948,1963]
                        object: ThisExpression[1948,1952]
                        property: Identifier[1953,1963] name="isoWeekday"
                    right: Literal[1968,1969] value=1 raw="1"
          consequent[1]: BreakStatement[1998,2004]
        cases[5]: SwitchCase[2013,2024]
          test: Literal[2018,2023] value="day" raw="'day'"
        cases[6]: SwitchCase[2033,2136]
          test: Literal[2038,2044] value="date" raw="'date'"
          consequent[0]: ExpressionStatement[2058,2117]
            expression: AssignmentExpression[2058,2116] operator="="
              left: Identifier[2058,2062] name="time"
              right: CallExpression[2065,2116]
                callee: Identifier[2065,2076] name="startOfDate"
                arguments[0]: CallExpression[2077,2088]
                  callee: MemberExpression[2077,2086]
                    object: ThisExpression[2077,2081]
                    property: Identifier[2082,2086] name="year"
                arguments[1]: CallExpression[2090,2102]
                  callee: MemberExpression[2090,2100]
                    object: ThisExpression[2090,2094]
                    property: Identifier[2095,2100] name="month"
                arguments[2]: CallExpression[2104,2115]
                  callee: MemberExpression[2104,2113]
                    object: ThisExpression[2104,2108]
                    property: Identifier[2109,2113] name="date"
          consequent[1]: BreakStatement[2130,2136]
        cases[7]: SwitchCase[2145,2361]
          test: Literal[2150,2156] value="hour" raw="'hour'"
          consequent[0]: ExpressionStatement[2170,2195]
            expression: AssignmentExpression[2170,2194] operator="="
              left: Identifier[2170,2174] name="time"
              right: CallExpression[2177,2194]
                callee: MemberExpression[2177,2192]
                  object: MemberExpression[2177,2184]
                    object: ThisExpression[2177,2181]
                    property: Identifier[2182,2184] name="_d"
                  property: Identifier[2185,2192] name="valueOf"
          consequent[1]: ExpressionStatement[2208,2342]
            expression: AssignmentExpression[2208,2341] operator="-="
              left: Identifier[2208,2212] name="time"
              right: CallExpression[2216,2341]
                callee: Identifier[2216,2221] name="mod$1"
                arguments[0]: BinaryExpression[2239,2298] operator="+"
                  left: Identifier[2239,2243] name="time"
                  right: ConditionalExpression[2247,2297]
                    test: MemberExpression[2247,2258]
                      object: ThisExpression[2247,2251]
                      property: Identifier[2252,2258] name="_isUTC"
                    consequent: Literal[2261,2262] value=0 raw="0"
                    alternate: BinaryExpression[2265,2297] operator="*"
                      left: CallExpression[2265,2281]
                        callee: MemberExpression[2265,2279]
                          object: ThisExpression[2265,2269]
                          property: Identifier[2270,2279] name="utcOffset"
                      right: Identifier[2284,2297] name="MS_PER_MINUTE"
                arguments[1]: Identifier[2316,2327] name="MS_PER_HOUR"
          consequent[2]: BreakStatement[2355,2361]
        cases[8]: SwitchCase[2370,2489]
          test: Literal[2375,2383] value="minute" raw="'minute'"
          consequent[0]: ExpressionStatement[2397,2422]
            expression: AssignmentExpression[2397,2421] operator="="
              left: Identifier[2397,2401] name="time"
              right: CallExpression[2404,2421]
                callee: MemberExpression[2404,2419]
                  object: MemberExpression[2404,2411]
                    object: ThisExpression[2404,2408]
                    property: Identifier[2409,2411] name="_d"
                  property: Identifier[2412,2419] name="valueOf"
          consequent[1]: ExpressionStatement[2435,2470]
            expression: AssignmentExpression[2435,2469] operator="-="
              left: Identifier[2435,2439] name="time"
              right: CallExpression[2443,2469]
                callee: Identifier[2443,2448] name="mod$1"
                arguments[0]: Identifier[2449,2453] name="time"
                arguments[1]: Identifier[2455,2468] name="MS_PER_MINUTE"
          consequent[2]: BreakStatement[2483,2489]
        cases[9]: SwitchCase[2498,2617]
          test: Literal[2503,2511] value="second" raw="'second'"
          consequent[0]: ExpressionStatement[2525,2550]
            expression: AssignmentExpression[2525,2549] operator="="
              left: Identifier[2525,2529] name="time"
              right: CallExpression[2532,2549]
                callee: MemberExpression[2532,2547]
                  object: MemberExpression[2532,2539]
                    object: ThisExpression[2532,2536]
                    property: Identifier[2537,2539] name="_d"
                  property: Identifier[2540,2547] name="valueOf"
          consequent[1]: ExpressionStatement[2563,2598]
            expression: AssignmentExpression[2563,2597] operator="-="
              left: Identifier[2563,2567] name="time"
              right: CallExpression[2571,2597]
                callee: Identifier[2571,2576] name="mod$1"
                arguments[0]: Identifier[2577,2581] name="time"
                arguments[1]: Identifier[2583,2596] name="MS_PER_SECOND"
          consequent[2]: BreakStatement[2611,2617]
      body[5]: ExpressionStatement[2629,2651]
        expression: CallExpression[2629,2650]
          callee: MemberExpression[2629,2644]
            object: MemberExpression[2629,2636]
              object: ThisExpression[2629,2633]
              property: Identifier[2634,2636] name="_d"
            property: Identifier[2637,2644] name="setTime"
          arguments: Identifier[2645,2649] name="time"
      body[6]: ExpressionStatement[2656,2687]
        expression: CallExpression[2656,2686]
          callee: MemberExpression[2656,2674]
            object: Identifier[2656,2661] name="hooks"
            property: Identifier[2662,2674] name="updateOffset"
          arguments[0]: ThisExpression[2675,2679]
          arguments[1]: Literal[2681,2685] value=true raw="true"
      body[7]: ReturnStatement[2692,2704]
        argument: ThisExpression[2699,2703]
  body[5]: FunctionDeclaration[2708,4727]
    id: Identifier[2717,2722] name="endOf"
    params: Identifier[2723,2728] name="units"
    body: BlockStatement[2730,4727]
      body[0]: VariableDeclaration[2736,2758] kind="var"
        declarations[0]: VariableDeclarator[2740,2744]
          id: Identifier[2740,2744] name="time"
        declarations[1]: VariableDeclarator[2746,2757]
          id: Identifier[2746,2757] name="startOfDate"
      body[1]: ExpressionStatement[2763,2793]
        expression: AssignmentExpression[2763,2792] operator="="
          left: Identifier[2763,2768] name="units"
          right: CallExpression[2771,2792]
            callee: Identifier[2771,2785] name="normalizeUnits"
            arguments: Identifier[2786,2791] name="units"
      body[2]: IfStatement[2798,2897]
        test: LogicalExpression[2802,2867] operator="||"
          left: LogicalExpression[2802,2848] operator="||"
            left: BinaryExpression[2802,2821] operator="==="
              left: Identifier[2802,2807] name="units"
              right: Identifier[2812,2821] name="undefined"
            right: BinaryExpression[2825,2848] operator="==="
              left: Identifier[2825,2830] name="units"
              right: Literal[2835,2848] value="millisecond" raw="'millisecond'"
          right: UnaryExpression[2852,2867] prefix operator="!"
            argument: CallExpression[2853,2867]
              callee: MemberExpression[2853,2865]
                object: ThisExpression[2853,2857]
                property: Identifier[2858,2865] name="isValid"
        consequent: BlockStatement[2869,2897]
          body: ReturnStatement[2879,2891]
            argument: ThisExpression[2886,2890]
      body[3]: ExpressionStatement[2903,2965]
        expression: AssignmentExpression[2903,2964] operator="="
          left: Identifier[2903,2914] name="startOfDate"
          right: ConditionalExpression[2917,2964]
            test: MemberExpression[2917,2928]
              object: ThisExpression[2917,2921]
              property: Identifier[2922,2928] name="_isUTC"
            consequent: Identifier[2931,2945] name="utcStartOfDate"
            alternate: Identifier[2948,2964] name="localStartOfDate"
      body[4]: SwitchStatement[2971,4644]
        discriminant: Identifier[2979,2984] name="units"
        cases[0]: SwitchCase[2996,3086]
          test: Literal[3001,3007] value="year" raw="'year'"
          consequent[0]: ExpressionStatement[3021,3067]
            expression: AssignmentExpression[3021,3066] operator="="
              left: Identifier[3021,3025] name="time"
              right: BinaryExpression[3028,3066] operator="-"
                left: CallExpression[3028,3062]
                  callee: Identifier[3028,3039] name="startOfDate"
                  arguments[0]: BinaryExpression[3040,3055] operator="+"
                    left: CallExpression[3040,3051]
                      callee: MemberExpression[3040,3049]
                        object: ThisExpression[3040,3044]
                        property: Identifier[3045,3049] name="year"
                    right: Literal[3054,3055] value=1 raw="1"
                  arguments[1]: Literal[3057,3058] value=0 raw="0"
                  arguments[2]: Literal[3060,3061] value=1 raw="1"
                right: Literal[3065,3066] value=1 raw="1"
          consequent[1]: BreakStatement[3080,3086]
        cases[1]: SwitchCase[3095,3314]
          test: Literal[3100,3109] value="quarter" raw="'quarter'"
          consequent[0]: ExpressionStatement[3123,3295]
            expression: AssignmentExpression[3123,3294] operator="="
              left: Identifier[3123,3127] name="time"
              right: BinaryExpression[3146,3294] operator="-"
                left: CallExpression[3146,3290]
                  callee: Identifier[3146,3157] name="startOfDate"
                  arguments[0]: CallExpression[3179,3190]
                    callee: MemberExpression[3179,3188]
                      object: ThisExpression[3179,3183]
                      property: Identifier[3184,3188] name="year"
                  arguments[1]: BinaryExpression[3212,3249] operator="+"
                    left: BinaryExpression[3212,3245] operator="-"
                      left: CallExpression[3212,3224]
                        callee: MemberExpression[3212,3222]
                          object: ThisExpression[3212,3216]
                          property: Identifier[3217,3222] name="month"
                      right: BinaryExpression[3228,3244] operator="%"
                        left: CallExpression[3228,3240]
                          callee: MemberExpression[3228,3238]
                            object: ThisExpression[3228,3232]
                            property: Identifier[3233,3238] name="month"
                        right: Literal[3243,3244] value=3 raw="3"
                    right: Literal[3248,3249] value=3 raw="3"
                  arguments[2]: Literal[3271,3272] value=1 raw="1"
                right: Literal[3293,3294] value=1 raw="1"
          consequent[1]: BreakStatement[3308,3314]
        cases[2]: SwitchCase[3323,3425]
          test: Literal[3328,3335] value="month" raw="'month'"
          consequent[0]: ExpressionStatement[3349,3406]
            expression: AssignmentExpression[3349,3405] operator="="
              left: Identifier[3349,3353] name="time"
              right: BinaryExpression[3356,3405] operator="-"
                left: CallExpression[3356,3401]
                  callee: Identifier[3356,3367] name="startOfDate"
                  arguments[0]: CallExpression[3368,3379]
                    callee: MemberExpression[3368,3377]
                      object: ThisExpression[3368,3372]
                      property: Identifier[3373,3377] name="year"
                  arguments[1]: BinaryExpression[3381,3397] operator="+"
                    left: CallExpression[3381,3393]
                      callee: MemberExpression[3381,3391]
                        object: ThisExpression[3381,3385]
                        property: Identifier[3386,3391] name="month"
                    right: Literal[3396,3397] value=1 raw="1"
                  arguments[2]: Literal[3399,3400] value=1 raw="1"
                right: Literal[3404,3405] value=1 raw="1"
          consequent[1]: BreakStatement[3419,3425]
        cases[3]: SwitchCase[3434,3656]
          test: Literal[3439,3445] value="week" raw="'week'"
          consequent[0]: ExpressionStatement[3459,3637]
            expression: AssignmentExpression[3459,3636] operator="="
              left: Identifier[3459,3463] name="time"
              right: BinaryExpression[3482,3636] operator="-"
                left: CallExpression[3482,3632]
                  callee: Identifier[3482,3493] name="startOfDate"
                  arguments[0]: CallExpression[3515,3526]
                    callee: MemberExpression[3515,3524]
                      object: ThisExpression[3515,3519]
                      property: Identifier[3520,3524] name="year"
                  arguments[1]: CallExpression[3548,3560]
                    callee: MemberExpression[3548,3558]
                      object: ThisExpression[3548,3552]
                      property: Identifier[3553,3558] name="month"
                  arguments[2]: BinaryExpression[3582,3614] operator="+"
                    left: BinaryExpression[3582,3610] operator="-"
                      left: CallExpression[3582,3593]
                        callee: MemberExpression[3582,3591]
                          object: ThisExpression[3582,3586]
                          property: Identifier[3587,3591] name="date"
                      right: CallExpression[3596,3610]
                        callee: MemberExpression[3596,3608]
                          object: ThisExpression[3596,3600]
                          property: Identifier[3601,3608] name="weekday"
                    right: Literal[3613,3614] value=7 raw="7"
                right: Literal[3635,3636] value=1 raw="1"
          consequent[1]: BreakStatement[3650,3656]
        cases[4]: SwitchCase[3665,3899]
          test: Literal[3670,3679] value="isoWeek" raw="'isoWeek'"
          consequent[0]: ExpressionStatement[3693,3880]
            expression: AssignmentExpression[3693,3879] operator="="
              left: Identifier[3693,3697] name="time"
              right: BinaryExpression[3716,3879] operator="-"
                left: CallExpression[3716,3875]
                  callee: Identifier[3716,3727] name="startOfDate"
                  arguments[0]: CallExpression[3749,3760]
                    callee: MemberExpression[3749,3758]
                      object: ThisExpression[3749,3753]
                      property: Identifier[3754,3758] name="year"
                  arguments[1]: CallExpression[3782,3794]
                    callee: MemberExpression[3782,3792]
                      object: ThisExpression[3782,3786]
                      property: Identifier[3787,3792] name="month"
                  arguments[2]: BinaryExpression[3816,3857] operator="+"
                    left: BinaryExpression[3816,3853] operator="-"
                      left: CallExpression[3816,3827]
                        callee: MemberExpression[3816,3825]
                          object: ThisExpression[3816,3820]
                          property: Identifier[3821,3825] name="date"
                      right: BinaryExpression[3831,3852] operator="-"
                        left: CallExpression[3831,3848]
                          callee: MemberExpression[3831,3846]
                            object: ThisExpression[3831,3835]
                            property: Identifier[3836,3846] name="isoWeekday"
                        right: Literal[3851,3852] value=1 raw="1"
                    right: Literal[3856,3857] value=7 raw="7"
                right: Literal[3878,3879] value=1 raw="1"
          consequent[1]: BreakStatement[3893,3899]
        cases[5]: SwitchCase[3908,3919]
          test: Literal[3913,3918] value="day" raw="'day'"
        cases[6]: SwitchCase[3928,4039]
          test: Literal[3933,3939] value="date" raw="'date'"
          consequent[0]: ExpressionStatement[3953,4020]
            expression: AssignmentExpression[3953,4019] operator="="
              left: Identifier[3953,3957] name="time"
              right: BinaryExpression[3960,4019] operator="-"
                left: CallExpression[3960,4015]
                  callee: Identifier[3960,3971] name="startOfDate"
                  arguments[0]: CallExpression[3972,3983]
                    callee: MemberExpression[3972,3981]
                      object: ThisExpression[3972,3976]
                      property: Identifier[3977,3981] name="year"
                  arguments[1]: CallExpression[3985,3997]
                    callee: MemberExpression[3985,3995]
                      object: ThisExpression[3985,3989]
                      property: Identifier[3990,3995] name="month"
                  arguments[2]: BinaryExpression[3999,4014] operator="+"
                    left: CallExpression[3999,4010]
                      callee: MemberExpression[3999,4008]
                        object: ThisExpression[3999,4003]
                        property: Identifier[4004,4008] name="date"
                    right: Literal[4013,4014] value=1 raw="1"
                right: Literal[4018,4019] value=1 raw="1"
          consequent[1]: BreakStatement[4033,4039]
        cases[7]: SwitchCase[4048,4342]
          test: Literal[4053,4059] value="hour" raw="'hour'"
          consequent[0]: ExpressionStatement[4073,4098]
            expression: AssignmentExpression[4073,4097] operator="="
              left: Identifier[4073,4077] name="time"
              right: CallExpression[4080,4097]
                callee: MemberExpression[4080,4095]
                  object: MemberExpression[4080,4087]
                    object: ThisExpression[4080,4084]
                    property: Identifier[4085,4087] name="_d"
                  property: Identifier[4088,4095] name="valueOf"
          consequent[1]: ExpressionStatement[4111,4323]
            expression: AssignmentExpression[4111,4322] operator="+="
              left: Identifier[4111,4115] name="time"
              right: BinaryExpression[4135,4322] operator="-"
                left: BinaryExpression[4135,4302] operator="-"
                  left: Identifier[4135,4146] name="MS_PER_HOUR"
                  right: CallExpression[4165,4302]
                    callee: Identifier[4165,4170] name="mod$1"
                    arguments[0]: BinaryExpression[4192,4251] operator="+"
                      left: Identifier[4192,4196] name="time"
                      right: ConditionalExpression[4200,4250]
                        test: MemberExpression[4200,4211]
                          object: ThisExpression[4200,4204]
                          property: Identifier[4205,4211] name="_isUTC"
                        consequent: Literal[4214,4215] value=0 raw="0"
                        alternate: BinaryExpression[4218,4250] operator="*"
                          left: CallExpression[4218,4234]
                            callee: MemberExpression[4218,4232]
                              object: ThisExpression[4218,4222]
                              property: Identifier[4223,4232] name="utcOffset"
                          right: Identifier[4237,4250] name="MS_PER_MINUTE"
                    arguments[1]: Identifier[4273,4284] name="MS_PER_HOUR"
                right: Literal[4321,4322] value=1 raw="1"
          consequent[2]: BreakStatement[4336,4342]
        cases[8]: SwitchCase[4351,4490]
          test: Literal[4356,4364] value="minute" raw="'minute'"
          consequent[0]: ExpressionStatement[4378,4403]
            expression: AssignmentExpression[4378,4402] operator="="
              left: Identifier[4378,4382] name="time"
              right: CallExpression[4385,4402]
                callee: MemberExpression[4385,4400]
                  object: MemberExpression[4385,4392]
                    object: ThisExpression[4385,4389]
                    property: Identifier[4390,4392] name="_d"
                  property: Identifier[4393,4400] name="valueOf"
          consequent[1]: ExpressionStatement[4416,4471]
            expression: AssignmentExpression[4416,4470] operator="+="
              left: Identifier[4416,4420] name="time"
              right: BinaryExpression[4424,4470] operator="-"
                left: BinaryExpression[4424,4466] operator="-"
                  left: Identifier[4424,4437] name="MS_PER_MINUTE"
                  right: CallExpression[4440,4466]
                    callee: Identifier[4440,4445] name="mod$1"
                    arguments[0]: Identifier[4446,4450] name="time"
                    arguments[1]: Identifier[4452,4465] name="MS_PER_MINUTE"
                right: Literal[4469,4470] value=1 raw="1"
          consequent[2]: BreakStatement[4484,4490]
        cases[9]: SwitchCase[4499,4638]
          test: Literal[4504,4512] value="second" raw="'second'"
          consequent[0]: ExpressionStatement[4526,4551]
            expression: AssignmentExpression[4526,4550] operator="="
              left: Identifier[4526,4530] name="time"
              right: CallExpression[4533,4550]
                callee: MemberExpression[4533,4548]
                  object: MemberExpression[4533,4540]
                    object: ThisExpression[4533,4537]
                    property: Identifier[4538,4540] name="_d"
                  property: Identifier[4541,4548] name="valueOf"
          consequent[1]: ExpressionStatement[4564,4619]
            expression: AssignmentExpression[4564,4618] operator="+="
              left: Identifier[4564,4568] name="time"
              right: BinaryExpression[4572,4618] operator="-"
                left: BinaryExpression[4572,4614] operator="-"
                  left: Identifier[4572,4585] name="MS_PER_SECOND"
                  right: CallExpression[4588,4614]
                    callee: Identifier[4588,4593] name="mod$1"
                    arguments[0]: Identifier[4594,4598] name="time"
                    arguments[1]: Identifier[4600,4613] name="MS_PER_SECOND"
                right: Literal[4617,4618] value=1 raw="1"
          consequent[2]: BreakStatement[4632,4638]
      body[5]: ExpressionStatement[4650,4672]
        expression: CallExpression[4650,4671]
          callee: MemberExpression[4650,4665]
            object: MemberExpression[4650,4657]
              object: ThisExpression[4650,4654]
              property: Identifier[4655,4657] name="_d"
            property: Identifier[4658,4665] name="setTime"
          arguments: Identifier[4666,4670] name="time"
      body[6]: ExpressionStatement[4677,4708]
        expression: CallExpression[4677,4707]
          callee: MemberExpression[4677,4695]
            object: Identifier[4677,4682] name="hooks"
            property: Identifier[4683,4695] name="updateOffset"
          arguments[0]: ThisExpression[4696,4700]
          arguments[1]: Literal[4702,4706] value=true raw="true"
      body[7]: ReturnStatement[4713,4725]
        argument: ThisExpression[4720,4724]
  body[6]: FunctionDeclaration[4729,4811]
    id: Identifier[4738,4745] name="valueOf"
    body: BlockStatement[4748,4811]
      body: ReturnStatement[4754,4809]
        argument: BinaryExpression[4761,4808] operator="-"
          left: CallExpression[4761,4778]
            callee: MemberExpression[4761,4776]
              object: MemberExpression[4761,4768]
                object: ThisExpression[4761,4765]
                property: Identifier[4766,4768] name="_d"
              property: Identifier[4769,4776] name="valueOf"
          right: BinaryExpression[4781,4808] operator="*"
            left: LogicalExpression[4782,4799] operator="||"
              left: MemberExpression[4782,4794]
                object: ThisExpression[4782,4786]
                property: Identifier[4787,4794] name="_offset"
              right: Literal[4798,4799] value=0 raw="0"
            right: Literal[4803,4808] value=60000 raw="60000"
  body[7]: FunctionDeclaration[4813,4878]
    id: Identifier[4822,4826] name="unix"
    body: BlockStatement[4829,4878]
      body: ReturnStatement[4835,4876]
        argument: CallExpression[4842,4875]
          callee: MemberExpression[4842,4852]
            object: Identifier[4842,4846] name="Math"
            property: Identifier[4847,4852] name="floor"
          arguments: BinaryExpression[4853,4874] operator="/"
            left: CallExpression[4853,4867]
              callee: MemberExpression[4853,4865]
                object: ThisExpression[4853,4857]
                property: Identifier[4858,4865] name="valueOf"
            right: Literal[4870,4874] value=1000 raw="1000"
  body[8]: FunctionDeclaration[4880,4938]
    id: Identifier[4889,4895] name="toDate"
    body: BlockStatement[4898,4938]
      body: ReturnStatement[4904,4936]
        argument: NewExpression[4911,4935]
          callee: Identifier[4915,4919] name="Date"
          arguments: CallExpression[4920,4934]
            callee: MemberExpression[4920,4932]
              object: ThisExpression[4920,4924]
              property: Identifier[4925,4932] name="valueOf"
  body[9]: ExpressionStatement[4941,4970]
    expression: CallExpression[4941,4970]
      callee: MemberExpression[4941,4952]
        object: Identifier[4941,4948] name="console"
        property: Identifier[4949,4952] name="log"
      arguments: Identifier[4953,4969] name="MS_PER_400_YEARS"
```

## prints {"mode":"beautify"}: code

```
var MS_PER_SECOND = 1e3,
MS_PER_MINUTE = 60 * MS_PER_SECOND,
MS_PER_HOUR = 60 * MS_PER_MINUTE,
MS_PER_400_YEARS = (365 * 400 + 97) * 24 * MS_PER_HOUR;
function mod$1(dividend, divisor) {
  return (dividend % divisor + divisor) % divisor;
}

function localStartOfDate(y, m, d) {
  if (y < 100 && y >= 0) {
    return new Date(y + 400, m, d) - MS_PER_400_YEARS;
  } else {
    return new Date(y, m, d).valueOf();
  }
}

function utcStartOfDate(y, m, d) {
  if (y < 100 && y >= 0) {
    return Date.UTC(y + 400, m, d) - MS_PER_400_YEARS;
  } else {
    return Date.UTC(y, m, d);
  }
}

function startOf(units) {
  var time, startOfDate;
  units = normalizeUnits(units);
  if (units === undefined || units === "millisecond" || !this.isValid()) {
    return this;
  }

  startOfDate = this._isUTC ? utcStartOfDate : localStartOfDate;

  switch (units) {
    case "year":
      time = startOfDate(this.year(), 0, 1);
      break;
    case "quarter":
      time = startOfDate(this.year(), this.month() - this.month() % 3, 1);
      break;
    case "month":
      time = startOfDate(this.year(), this.month(), 1);
      break;
    case "week":
      time =
        startOfDate(this.year(), this.month(), this.date() - this.weekday());
      break;
    case "isoWeek":
      time =
        startOfDate(
          this.year(),
          this.month(),
          this.date() - (this.isoWeekday() - 1)
        );
      break;
    case "day":
    case "date":
      time = startOfDate(this.year(), this.month(), this.date());
      break;
    case "hour":
      time = this._d.valueOf();
      time -=
        mod$1(
          time + (this._isUTC ? 0 : this.utcOffset() * MS_PER_MINUTE),
          MS_PER_HOUR
        );
      break;
    case "minute":
      time = this._d.valueOf();
      time -= mod$1(time, MS_PER_MINUTE);
      break;
    case "second":
      time = this._d.valueOf();
      time -= mod$1(time, MS_PER_SECOND);
      break;
  }

  this._d.setTime(time);
  hooks.updateOffset(this, true);
  return this;
}

function endOf(units) {
  var time, startOfDate;
  units = normalizeUnits(units);
  if (units === undefined || units === "millisecond" || !this.isValid()) {
    return this;
  }

  startOfDate = this._isUTC ? utcStartOfDate : localStartOfDate;

  switch (units) {
    case "year":
      time = startOfDate(this.year() + 1, 0, 1) - 1;
      break;
    case "quarter":
      time =
        startOfDate(this.year(), this.month() - this.month() % 3 + 3, 1) - 1;
      break;
    case "month":
      time = startOfDate(this.year(), this.month() + 1, 1) - 1;
      break;
    case "week":
      time =
        startOfDate(
          this.year(),
          this.month(),
          this.date() - this.weekday() + 7
        ) -
        1;
      break;
    case "isoWeek":
      time =
        startOfDate(
          this.year(),
          this.month(),
          this.date() - (this.isoWeekday() - 1) + 7
        ) -
        1;
      break;
    case "day":
    case "date":
      time = startOfDate(this.year(), this.month(), this.date() + 1) - 1;
      break;
    case "hour":
      time = this._d.valueOf();
      time +=
        MS_PER_HOUR -
        mod$1(
          time + (this._isUTC ? 0 : this.utcOffset() * MS_PER_MINUTE),
          MS_PER_HOUR
        ) -
        1;
      break;
    case "minute":
      time = this._d.valueOf();
      time += MS_PER_MINUTE - mod$1(time, MS_PER_MINUTE) - 1;
      break;
    case "second":
      time = this._d.valueOf();
      time += MS_PER_SECOND - mod$1(time, MS_PER_SECOND) - 1;
      break;
  }

  this._d.setTime(time);
  hooks.updateOffset(this, true);
  return this;
}

function valueOf() {
  return this._d.valueOf() - (this._offset || 0) * 6e4;
}

function unix() {
  return Math.floor(this.valueOf() / 1e3);
}

function toDate() {
  return new Date(this.valueOf());
}

console.log(MS_PER_400_YEARS);
```

## prints {"mode":"minify"}: code

```
var MS_PER_SECOND=1e3,MS_PER_MINUTE=60*MS_PER_SECOND,MS_PER_HOUR=60*MS_PER_MINUTE,MS_PER_400_YEARS=(365*400+97)*24*MS_PER_HOUR;function mod$1(dividend,divisor){return(dividend%divisor+divisor)%divisor}function localStartOfDate(y,m,d){if(y<100&&y>=0){return new Date(y+400,m,d)-MS_PER_400_YEARS}else{return new Date(y,m,d).valueOf()}}function utcStartOfDate(y,m,d){if(y<100&&y>=0){return Date.UTC(y+400,m,d)-MS_PER_400_YEARS}else{return Date.UTC(y,m,d)}}function startOf(units){var time,startOfDate;units=normalizeUnits(units);if(units===undefined||units==="millisecond"||!this.isValid()){return this}startOfDate=this._isUTC?utcStartOfDate:localStartOfDate;switch(units){case"year":time=startOfDate(this.year(),0,1);break;case"quarter":time=startOfDate(this.year(),this.month()-this.month()%3,1);break;case"month":time=startOfDate(this.year(),this.month(),1);break;case"week":time=startOfDate(this.year(),this.month(),this.date()-this.weekday());break;case"isoWeek":time=startOfDate(this.year(),this.month(),this.date()-(this.isoWeekday()-1));break;case"day":case"date":time=startOfDate(this.year(),this.month(),this.date());break;case"hour":time=this._d.valueOf();time-=mod$1(time+(this._isUTC?0:this.utcOffset()*MS_PER_MINUTE),MS_PER_HOUR);break;case"minute":time=this._d.valueOf();time-=mod$1(time,MS_PER_MINUTE);break;case"second":time=this._d.valueOf();time-=mod$1(time,MS_PER_SECOND);break}this._d.setTime(time);hooks.updateOffset(this,true);return this}function endOf(units){var time,startOfDate;units=normalizeUnits(units);if(units===undefined||units==="millisecond"||!this.isValid()){return this}startOfDate=this._isUTC?utcStartOfDate:localStartOfDate;switch(units){case"year":time=startOfDate(this.year()+1,0,1)-1;break;case"quarter":time=startOfDate(this.year(),this.month()-this.month()%3+3,1)-1;break;case"month":time=startOfDate(this.year(),this.month()+1,1)-1;break;case"week":time=startOfDate(this.year(),this.month(),this.date()-this.weekday()+7)-1;break;case"isoWeek":time=startOfDate(this.year(),this.month(),this.date()-(this.isoWeekday()-1)+7)-1;break;case"day":case"date":time=startOfDate(this.year(),this.month(),this.date()+1)-1;break;case"hour":time=this._d.valueOf();time+=MS_PER_HOUR-mod$1(time+(this._isUTC?0:this.utcOffset()*MS_PER_MINUTE),MS_PER_HOUR)-1;break;case"minute":time=this._d.valueOf();time+=MS_PER_MINUTE-mod$1(time,MS_PER_MINUTE)-1;break;case"second":time=this._d.valueOf();time+=MS_PER_SECOND-mod$1(time,MS_PER_SECOND)-1;break}this._d.setTime(time);hooks.updateOffset(this,true);return this}function valueOf(){return this._d.valueOf()-(this._offset||0)*6e4}function unix(){return Math.floor(this.valueOf()/1e3)}function toDate(){return new Date(this.valueOf())}console.log(MS_PER_400_YEARS);
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020,"mode":"minify"}: code

```
var MS_PER_SECOND=1e3,MS_PER_MINUTE=60*MS_PER_SECOND,MS_PER_HOUR=60*MS_PER_MINUTE,MS_PER_400_YEARS=3506328*MS_PER_HOUR;function mod$1(t,e){return(t%e+e)%e}function localStartOfDate(t,e,a){return t<100&&t>=0?new Date(t+400,e,a)-MS_PER_400_YEARS:new Date(t,e,a).valueOf()}function utcStartOfDate(t,e,a){return t<100&&t>=0?Date.UTC(t+400,e,a)-MS_PER_400_YEARS:Date.UTC(t,e,a)}function startOf(t){var e,a;t=normalizeUnits(t);if(t===void 0||t===`millisecond`||!this.isValid())return this;a=this._isUTC?utcStartOfDate:localStartOfDate;switch(t){case`year`:e=a(this.year(),0,1);break;case`quarter`:e=a(this.year(),this.month()-this.month()%3,1);break;case`month`:e=a(this.year(),this.month(),1);break;case`week`:e=a(this.year(),this.month(),this.date()-this.weekday());break;case`isoWeek`:e=a(this.year(),this.month(),this.date()-(this.isoWeekday()-1));break;case`day`:case`date`:e=a(this.year(),this.month(),this.date());break;case`hour`:e=this._d.valueOf(),e-=mod$1(e+(this._isUTC?0:this.utcOffset()*MS_PER_MINUTE),MS_PER_HOUR);break;case`minute`:e=this._d.valueOf(),e-=mod$1(e,MS_PER_MINUTE);break;case`second`:e=this._d.valueOf(),e-=mod$1(e,MS_PER_SECOND)}return this._d.setTime(e),hooks.updateOffset(this,!0),this}function endOf(t){var e,a;t=normalizeUnits(t);if(t===void 0||t===`millisecond`||!this.isValid())return this;a=this._isUTC?utcStartOfDate:localStartOfDate;switch(t){case`year`:e=a(this.year()+1,0,1)-1;break;case`quarter`:e=a(this.year(),this.month()-this.month()%3+3,1)-1;break;case`month`:e=a(this.year(),this.month()+1,1)-1;break;case`week`:e=a(this.year(),this.month(),this.date()-this.weekday()+7)-1;break;case`isoWeek`:e=a(this.year(),this.month(),this.date()-(this.isoWeekday()-1)+7)-1;break;case`day`:case`date`:e=a(this.year(),this.month(),this.date()+1)-1;break;case`hour`:e=this._d.valueOf(),e+=MS_PER_HOUR-mod$1(e+(this._isUTC?0:this.utcOffset()*MS_PER_MINUTE),MS_PER_HOUR)-1;break;case`minute`:e=this._d.valueOf(),e+=MS_PER_MINUTE-mod$1(e,MS_PER_MINUTE)-1;break;case`second`:e=this._d.valueOf(),e+=MS_PER_SECOND-mod$1(e,MS_PER_SECOND)-1}return this._d.setTime(e),hooks.updateOffset(this,!0),this}function valueOf(){return this._d.valueOf()-(this._offset||0)*6e4}function unix(){return Math.floor(this.valueOf()/1e3)}function toDate(){return new Date(this.valueOf())}console.log(MS_PER_400_YEARS);
```

## prints {"compress":{"passes":2,"ecma":2020,"collapse_vars":false},"mangle":true,"module":false,"ecma":2020,"mode":"minify"}: code

```
var MS_PER_SECOND=1e3,MS_PER_MINUTE=60*MS_PER_SECOND,MS_PER_HOUR=60*MS_PER_MINUTE,MS_PER_400_YEARS=3506328*MS_PER_HOUR;function mod$1(t,e){return(t%e+e)%e}function localStartOfDate(t,e,a){return t<100&&t>=0?new Date(t+400,e,a)-MS_PER_400_YEARS:new Date(t,e,a).valueOf()}function utcStartOfDate(t,e,a){return t<100&&t>=0?Date.UTC(t+400,e,a)-MS_PER_400_YEARS:Date.UTC(t,e,a)}function startOf(t){var e,a;if((t=normalizeUnits(t))===void 0||t===`millisecond`||!this.isValid())return this;a=this._isUTC?utcStartOfDate:localStartOfDate;switch(t){case`year`:e=a(this.year(),0,1);break;case`quarter`:e=a(this.year(),this.month()-this.month()%3,1);break;case`month`:e=a(this.year(),this.month(),1);break;case`week`:e=a(this.year(),this.month(),this.date()-this.weekday());break;case`isoWeek`:e=a(this.year(),this.month(),this.date()-(this.isoWeekday()-1));break;case`day`:case`date`:e=a(this.year(),this.month(),this.date());break;case`hour`:e=this._d.valueOf(),e-=mod$1(e+(this._isUTC?0:this.utcOffset()*MS_PER_MINUTE),MS_PER_HOUR);break;case`minute`:e=this._d.valueOf(),e-=mod$1(e,MS_PER_MINUTE);break;case`second`:e=this._d.valueOf(),e-=mod$1(e,MS_PER_SECOND)}return this._d.setTime(e),hooks.updateOffset(this,!0),this}function endOf(t){var e,a;if((t=normalizeUnits(t))===void 0||t===`millisecond`||!this.isValid())return this;a=this._isUTC?utcStartOfDate:localStartOfDate;switch(t){case`year`:e=a(this.year()+1,0,1)-1;break;case`quarter`:e=a(this.year(),this.month()-this.month()%3+3,1)-1;break;case`month`:e=a(this.year(),this.month()+1,1)-1;break;case`week`:e=a(this.year(),this.month(),this.date()-this.weekday()+7)-1;break;case`isoWeek`:e=a(this.year(),this.month(),this.date()-(this.isoWeekday()-1)+7)-1;break;case`day`:case`date`:e=a(this.year(),this.month(),this.date()+1)-1;break;case`hour`:e=this._d.valueOf(),e+=MS_PER_HOUR-mod$1(e+(this._isUTC?0:this.utcOffset()*MS_PER_MINUTE),MS_PER_HOUR)-1;break;case`minute`:e=this._d.valueOf(),e+=MS_PER_MINUTE-mod$1(e,MS_PER_MINUTE)-1;break;case`second`:e=this._d.valueOf(),e+=MS_PER_SECOND-mod$1(e,MS_PER_SECOND)-1}return this._d.setTime(e),hooks.updateOffset(this,!0),this}function valueOf(){return this._d.valueOf()-(this._offset||0)*6e4}function unix(){return Math.floor(this.valueOf()/1e3)}function toDate(){return new Date(this.valueOf())}console.log(MS_PER_400_YEARS);
```

## prints {"compress":{"passes":2,"ecma":2020,"sequences":false},"mangle":true,"module":false,"ecma":2020,"mode":"minify"}: code

```
var MS_PER_SECOND=1e3,MS_PER_MINUTE=60*MS_PER_SECOND,MS_PER_HOUR=60*MS_PER_MINUTE,MS_PER_400_YEARS=3506328*MS_PER_HOUR;function mod$1(t,e){return(t%e+e)%e}function localStartOfDate(t,e,a){return t<100&&t>=0?new Date(t+400,e,a)-MS_PER_400_YEARS:new Date(t,e,a).valueOf()}function utcStartOfDate(t,e,a){return t<100&&t>=0?Date.UTC(t+400,e,a)-MS_PER_400_YEARS:Date.UTC(t,e,a)}function startOf(t){var e,a;if((t=normalizeUnits(t))===void 0||t===`millisecond`||!this.isValid())return this;a=this._isUTC?utcStartOfDate:localStartOfDate;switch(t){case`year`:e=a(this.year(),0,1);break;case`quarter`:e=a(this.year(),this.month()-this.month()%3,1);break;case`month`:e=a(this.year(),this.month(),1);break;case`week`:e=a(this.year(),this.month(),this.date()-this.weekday());break;case`isoWeek`:e=a(this.year(),this.month(),this.date()-(this.isoWeekday()-1));break;case`day`:case`date`:e=a(this.year(),this.month(),this.date());break;case`hour`:e=this._d.valueOf();e-=mod$1(e+(this._isUTC?0:this.utcOffset()*MS_PER_MINUTE),MS_PER_HOUR);break;case`minute`:e=this._d.valueOf();e-=mod$1(e,MS_PER_MINUTE);break;case`second`:e=this._d.valueOf();e-=mod$1(e,MS_PER_SECOND)}this._d.setTime(e);hooks.updateOffset(this,!0);return this}function endOf(t){var e,a;if((t=normalizeUnits(t))===void 0||t===`millisecond`||!this.isValid())return this;a=this._isUTC?utcStartOfDate:localStartOfDate;switch(t){case`year`:e=a(this.year()+1,0,1)-1;break;case`quarter`:e=a(this.year(),this.month()-this.month()%3+3,1)-1;break;case`month`:e=a(this.year(),this.month()+1,1)-1;break;case`week`:e=a(this.year(),this.month(),this.date()-this.weekday()+7)-1;break;case`isoWeek`:e=a(this.year(),this.month(),this.date()-(this.isoWeekday()-1)+7)-1;break;case`day`:case`date`:e=a(this.year(),this.month(),this.date()+1)-1;break;case`hour`:e=this._d.valueOf();e+=MS_PER_HOUR-mod$1(e+(this._isUTC?0:this.utcOffset()*MS_PER_MINUTE),MS_PER_HOUR)-1;break;case`minute`:e=this._d.valueOf();e+=MS_PER_MINUTE-mod$1(e,MS_PER_MINUTE)-1;break;case`second`:e=this._d.valueOf();e+=MS_PER_SECOND-mod$1(e,MS_PER_SECOND)-1}this._d.setTime(e);hooks.updateOffset(this,!0);return this}function valueOf(){return this._d.valueOf()-(this._offset||0)*6e4}function unix(){return Math.floor(this.valueOf()/1e3)}function toDate(){return new Date(this.valueOf())}console.log(MS_PER_400_YEARS);
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":false,"module":false,"ecma":2020,"mode":"minify"}: code

```
var MS_PER_SECOND=1e3,MS_PER_MINUTE=60*MS_PER_SECOND,MS_PER_HOUR=60*MS_PER_MINUTE,MS_PER_400_YEARS=3506328*MS_PER_HOUR;function mod$1(dividend,divisor){return(dividend%divisor+divisor)%divisor}function localStartOfDate(y,m,d){return y<100&&y>=0?new Date(y+400,m,d)-MS_PER_400_YEARS:new Date(y,m,d).valueOf()}function utcStartOfDate(y,m,d){return y<100&&y>=0?Date.UTC(y+400,m,d)-MS_PER_400_YEARS:Date.UTC(y,m,d)}function startOf(units){var time,startOfDate;if((units=normalizeUnits(units))===void 0||units===`millisecond`||!this.isValid())return this;startOfDate=this._isUTC?utcStartOfDate:localStartOfDate;switch(units){case`year`:time=startOfDate(this.year(),0,1);break;case`quarter`:time=startOfDate(this.year(),this.month()-this.month()%3,1);break;case`month`:time=startOfDate(this.year(),this.month(),1);break;case`week`:time=startOfDate(this.year(),this.month(),this.date()-this.weekday());break;case`isoWeek`:time=startOfDate(this.year(),this.month(),this.date()-(this.isoWeekday()-1));break;case`day`:case`date`:time=startOfDate(this.year(),this.month(),this.date());break;case`hour`:time=this._d.valueOf(),time-=mod$1(time+(this._isUTC?0:this.utcOffset()*MS_PER_MINUTE),MS_PER_HOUR);break;case`minute`:time=this._d.valueOf(),time-=mod$1(time,MS_PER_MINUTE);break;case`second`:time=this._d.valueOf(),time-=mod$1(time,MS_PER_SECOND)}return this._d.setTime(time),hooks.updateOffset(this,!0),this}function endOf(units){var time,startOfDate;if((units=normalizeUnits(units))===void 0||units===`millisecond`||!this.isValid())return this;startOfDate=this._isUTC?utcStartOfDate:localStartOfDate;switch(units){case`year`:time=startOfDate(this.year()+1,0,1)-1;break;case`quarter`:time=startOfDate(this.year(),this.month()-this.month()%3+3,1)-1;break;case`month`:time=startOfDate(this.year(),this.month()+1,1)-1;break;case`week`:time=startOfDate(this.year(),this.month(),this.date()-this.weekday()+7)-1;break;case`isoWeek`:time=startOfDate(this.year(),this.month(),this.date()-(this.isoWeekday()-1)+7)-1;break;case`day`:case`date`:time=startOfDate(this.year(),this.month(),this.date()+1)-1;break;case`hour`:time=this._d.valueOf(),time+=MS_PER_HOUR-mod$1(time+(this._isUTC?0:this.utcOffset()*MS_PER_MINUTE),MS_PER_HOUR)-1;break;case`minute`:time=this._d.valueOf(),time+=MS_PER_MINUTE-mod$1(time,MS_PER_MINUTE)-1;break;case`second`:time=this._d.valueOf(),time+=MS_PER_SECOND-mod$1(time,MS_PER_SECOND)-1}return this._d.setTime(time),hooks.updateOffset(this,!0),this}function valueOf(){return this._d.valueOf()-(this._offset||0)*6e4}function unix(){return Math.floor(this.valueOf()/1e3)}function toDate(){return new Date(this.valueOf())}console.log(MS_PER_400_YEARS);
```

## prints {"mode":"copy"}: code

```
var MS_PER_SECOND = 1000,
    MS_PER_MINUTE = 60 * MS_PER_SECOND,
    MS_PER_HOUR = 60 * MS_PER_MINUTE,
    MS_PER_400_YEARS = (365 * 400 + 97) * 24 * MS_PER_HOUR;


// actual modulo - handles negative numbers (for dates before 1970):
function mod$1(dividend, divisor) {
    return ((dividend % divisor) + divisor) % divisor;
}

function localStartOfDate(y, m, d) {
    // the date constructor remaps years 0-99 to 1900-1999
    if (y < 100 && y >= 0) {
        // preserve leap years using a full 400 year cycle, then reset
        return new Date(y + 400, m, d) - MS_PER_400_YEARS;
    } else {
        return new Date(y, m, d).valueOf();
    }
}

function utcStartOfDate(y, m, d) {
    // Date.UTC remaps years 0-99 to 1900-1999
    if (y < 100 && y >= 0) {
        // preserve leap years using a full 400 year cycle, then reset
        return Date.UTC(y + 400, m, d) - MS_PER_400_YEARS;
    } else {
        return Date.UTC(y, m, d);
    }
}

function startOf(units) {
    var time, startOfDate;
    units = normalizeUnits(units);
    if (units === undefined || units === 'millisecond' || !this.isValid()) {
        return this;
    }

    startOfDate = this._isUTC ? utcStartOfDate : localStartOfDate;

    switch (units) {
        case 'year':
            time = startOfDate(this.year(), 0, 1);
            break;
        case 'quarter':
            time = startOfDate(
                this.year(),
                this.month() - (this.month() % 3),
                1
            );
            break;
        case 'month':
            time = startOfDate(this.year(), this.month(), 1);
            break;
        case 'week':
            time = startOfDate(
                this.year(),
                this.month(),
                this.date() - this.weekday()
            );
            break;
        case 'isoWeek':
            time = startOfDate(
                this.year(),
                this.month(),
                this.date() - (this.isoWeekday() - 1)
            );
            break;
        case 'day':
        case 'date':
            time = startOfDate(this.year(), this.month(), this.date());
            break;
        case 'hour':
            time = this._d.valueOf();
            time -= mod$1(
                time + (this._isUTC ? 0 : this.utcOffset() * MS_PER_MINUTE),
                MS_PER_HOUR
            );
            break;
        case 'minute':
            time = this._d.valueOf();
            time -= mod$1(time, MS_PER_MINUTE);
            break;
        case 'second':
            time = this._d.valueOf();
            time -= mod$1(time, MS_PER_SECOND);
            break;
    }

    this._d.setTime(time);
    hooks.updateOffset(this, true);
    return this;
}

function endOf(units) {
    var time, startOfDate;
    units = normalizeUnits(units);
    if (units === undefined || units === 'millisecond' || !this.isValid()) {
        return this;
    }

    startOfDate = this._isUTC ? utcStartOfDate : localStartOfDate;

    switch (units) {
        case 'year':
            time = startOfDate(this.year() + 1, 0, 1) - 1;
            break;
        case 'quarter':
            time =
                startOfDate(
                    this.year(),
                    this.month() - (this.month() % 3) + 3,
                    1
                ) - 1;
            break;
        case 'month':
            time = startOfDate(this.year(), this.month() + 1, 1) - 1;
            break;
        case 'week':
            time =
                startOfDate(
                    this.year(),
                    this.month(),
                    this.date() - this.weekday() + 7
                ) - 1;
            break;
        case 'isoWeek':
            time =
                startOfDate(
                    this.year(),
                    this.month(),
                    this.date() - (this.isoWeekday() - 1) + 7
                ) - 1;
            break;
        case 'day':
        case 'date':
            time = startOfDate(this.year(), this.month(), this.date() + 1) - 1;
            break;
        case 'hour':
            time = this._d.valueOf();
            time +=
                MS_PER_HOUR -
                mod$1(
                    time + (this._isUTC ? 0 : this.utcOffset() * MS_PER_MINUTE),
                    MS_PER_HOUR
                ) -
                1;
            break;
        case 'minute':
            time = this._d.valueOf();
            time += MS_PER_MINUTE - mod$1(time, MS_PER_MINUTE) - 1;
            break;
        case 'second':
            time = this._d.valueOf();
            time += MS_PER_SECOND - mod$1(time, MS_PER_SECOND) - 1;
            break;
    }

    this._d.setTime(time);
    hooks.updateOffset(this, true);
    return this;
}

function valueOf() {
    return this._d.valueOf() - (this._offset || 0) * 60000;
}

function unix() {
    return Math.floor(this.valueOf() / 1000);
}

function toDate() {
    return new Date(this.valueOf());
}


console.log(MS_PER_400_YEARS)

```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"module":false,"ecma":2020,"mangle":{"nthIdentifier":{"fixture":"longNames"}}}: code

```
var MS_PER_SECOND=1e3,MS_PER_MINUTE=60*MS_PER_SECOND,MS_PER_HOUR=60*MS_PER_MINUTE,MS_PER_400_YEARS=3506328*MS_PER_HOUR;function mod$1(customLong_0,customLong_1){return(customLong_0%customLong_1+customLong_1)%customLong_1}function localStartOfDate(customLong_0,customLong_1,customLong_2){return customLong_0<100&&customLong_0>=0?new Date(customLong_0+400,customLong_1,customLong_2)-MS_PER_400_YEARS:new Date(customLong_0,customLong_1,customLong_2).valueOf()}function utcStartOfDate(customLong_0,customLong_1,customLong_2){return customLong_0<100&&customLong_0>=0?Date.UTC(customLong_0+400,customLong_1,customLong_2)-MS_PER_400_YEARS:Date.UTC(customLong_0,customLong_1,customLong_2)}function startOf(customLong_0){var customLong_1,customLong_2;if((customLong_0=normalizeUnits(customLong_0))===void 0||customLong_0===`millisecond`||!this.isValid())return this;customLong_2=this._isUTC?utcStartOfDate:localStartOfDate;switch(customLong_0){case`year`:customLong_1=customLong_2(this.year(),0,1);break;case`quarter`:customLong_1=customLong_2(this.year(),this.month()-this.month()%3,1);break;case`month`:customLong_1=customLong_2(this.year(),this.month(),1);break;case`week`:customLong_1=customLong_2(this.year(),this.month(),this.date()-this.weekday());break;case`isoWeek`:customLong_1=customLong_2(this.year(),this.month(),this.date()-(this.isoWeekday()-1));break;case`day`:case`date`:customLong_1=customLong_2(this.year(),this.month(),this.date());break;case`hour`:customLong_1=this._d.valueOf(),customLong_1-=mod$1(customLong_1+(this._isUTC?0:this.utcOffset()*MS_PER_MINUTE),MS_PER_HOUR);break;case`minute`:customLong_1=this._d.valueOf(),customLong_1-=mod$1(customLong_1,MS_PER_MINUTE);break;case`second`:customLong_1=this._d.valueOf(),customLong_1-=mod$1(customLong_1,MS_PER_SECOND)}return this._d.setTime(customLong_1),hooks.updateOffset(this,!0),this}function endOf(customLong_0){var customLong_1,customLong_2;if((customLong_0=normalizeUnits(customLong_0))===void 0||customLong_0===`millisecond`||!this.isValid())return this;customLong_2=this._isUTC?utcStartOfDate:localStartOfDate;switch(customLong_0){case`year`:customLong_1=customLong_2(this.year()+1,0,1)-1;break;case`quarter`:customLong_1=customLong_2(this.year(),this.month()-this.month()%3+3,1)-1;break;case`month`:customLong_1=customLong_2(this.year(),this.month()+1,1)-1;break;case`week`:customLong_1=customLong_2(this.year(),this.month(),this.date()-this.weekday()+7)-1;break;case`isoWeek`:customLong_1=customLong_2(this.year(),this.month(),this.date()-(this.isoWeekday()-1)+7)-1;break;case`day`:case`date`:customLong_1=customLong_2(this.year(),this.month(),this.date()+1)-1;break;case`hour`:customLong_1=this._d.valueOf(),customLong_1+=MS_PER_HOUR-mod$1(customLong_1+(this._isUTC?0:this.utcOffset()*MS_PER_MINUTE),MS_PER_HOUR)-1;break;case`minute`:customLong_1=this._d.valueOf(),customLong_1+=MS_PER_MINUTE-mod$1(customLong_1,MS_PER_MINUTE)-1;break;case`second`:customLong_1=this._d.valueOf(),customLong_1+=MS_PER_SECOND-mod$1(customLong_1,MS_PER_SECOND)-1}return this._d.setTime(customLong_1),hooks.updateOffset(this,!0),this}function valueOf(){return this._d.valueOf()-(this._offset||0)*6e4}function unix(){return Math.floor(this.valueOf()/1e3)}function toDate(){return new Date(this.valueOf())}console.log(MS_PER_400_YEARS);
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"module":false,"ecma":2020,"mangle":{"reserved":["units"]}}: code

```
var MS_PER_SECOND=1e3,MS_PER_MINUTE=60*MS_PER_SECOND,MS_PER_HOUR=60*MS_PER_MINUTE,MS_PER_400_YEARS=3506328*MS_PER_HOUR;function mod$1(t,e){return(t%e+e)%e}function localStartOfDate(t,e,s){return t<100&&t>=0?new Date(t+400,e,s)-MS_PER_400_YEARS:new Date(t,e,s).valueOf()}function utcStartOfDate(t,e,s){return t<100&&t>=0?Date.UTC(t+400,e,s)-MS_PER_400_YEARS:Date.UTC(t,e,s)}function startOf(units){var t,e;if((units=normalizeUnits(units))===void 0||units===`millisecond`||!this.isValid())return this;e=this._isUTC?utcStartOfDate:localStartOfDate;switch(units){case`year`:t=e(this.year(),0,1);break;case`quarter`:t=e(this.year(),this.month()-this.month()%3,1);break;case`month`:t=e(this.year(),this.month(),1);break;case`week`:t=e(this.year(),this.month(),this.date()-this.weekday());break;case`isoWeek`:t=e(this.year(),this.month(),this.date()-(this.isoWeekday()-1));break;case`day`:case`date`:t=e(this.year(),this.month(),this.date());break;case`hour`:t=this._d.valueOf(),t-=mod$1(t+(this._isUTC?0:this.utcOffset()*MS_PER_MINUTE),MS_PER_HOUR);break;case`minute`:t=this._d.valueOf(),t-=mod$1(t,MS_PER_MINUTE);break;case`second`:t=this._d.valueOf(),t-=mod$1(t,MS_PER_SECOND)}return this._d.setTime(t),hooks.updateOffset(this,!0),this}function endOf(units){var t,e;if((units=normalizeUnits(units))===void 0||units===`millisecond`||!this.isValid())return this;e=this._isUTC?utcStartOfDate:localStartOfDate;switch(units){case`year`:t=e(this.year()+1,0,1)-1;break;case`quarter`:t=e(this.year(),this.month()-this.month()%3+3,1)-1;break;case`month`:t=e(this.year(),this.month()+1,1)-1;break;case`week`:t=e(this.year(),this.month(),this.date()-this.weekday()+7)-1;break;case`isoWeek`:t=e(this.year(),this.month(),this.date()-(this.isoWeekday()-1)+7)-1;break;case`day`:case`date`:t=e(this.year(),this.month(),this.date()+1)-1;break;case`hour`:t=this._d.valueOf(),t+=MS_PER_HOUR-mod$1(t+(this._isUTC?0:this.utcOffset()*MS_PER_MINUTE),MS_PER_HOUR)-1;break;case`minute`:t=this._d.valueOf(),t+=MS_PER_MINUTE-mod$1(t,MS_PER_MINUTE)-1;break;case`second`:t=this._d.valueOf(),t+=MS_PER_SECOND-mod$1(t,MS_PER_SECOND)-1}return this._d.setTime(t),hooks.updateOffset(this,!0),this}function valueOf(){return this._d.valueOf()-(this._offset||0)*6e4}function unix(){return Math.floor(this.valueOf()/1e3)}function toDate(){return new Date(this.valueOf())}console.log(MS_PER_400_YEARS);
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"module":false,"ecma":2020,"mangle":{"reserved":["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","$","_"]}}: code

```
var MS_PER_SECOND=1e3,MS_PER_MINUTE=60*MS_PER_SECOND,MS_PER_HOUR=60*MS_PER_MINUTE,MS_PER_400_YEARS=3506328*MS_PER_HOUR;function mod$1(tt,et){return(tt%et+et)%et}function localStartOfDate(y,m,d){return y<100&&y>=0?new Date(y+400,m,d)-MS_PER_400_YEARS:new Date(y,m,d).valueOf()}function utcStartOfDate(y,m,d){return y<100&&y>=0?Date.UTC(y+400,m,d)-MS_PER_400_YEARS:Date.UTC(y,m,d)}function startOf(tt){var et,at;if((tt=normalizeUnits(tt))===void 0||tt===`millisecond`||!this.isValid())return this;at=this._isUTC?utcStartOfDate:localStartOfDate;switch(tt){case`year`:et=at(this.year(),0,1);break;case`quarter`:et=at(this.year(),this.month()-this.month()%3,1);break;case`month`:et=at(this.year(),this.month(),1);break;case`week`:et=at(this.year(),this.month(),this.date()-this.weekday());break;case`isoWeek`:et=at(this.year(),this.month(),this.date()-(this.isoWeekday()-1));break;case`day`:case`date`:et=at(this.year(),this.month(),this.date());break;case`hour`:et=this._d.valueOf(),et-=mod$1(et+(this._isUTC?0:this.utcOffset()*MS_PER_MINUTE),MS_PER_HOUR);break;case`minute`:et=this._d.valueOf(),et-=mod$1(et,MS_PER_MINUTE);break;case`second`:et=this._d.valueOf(),et-=mod$1(et,MS_PER_SECOND)}return this._d.setTime(et),hooks.updateOffset(this,!0),this}function endOf(tt){var et,at;if((tt=normalizeUnits(tt))===void 0||tt===`millisecond`||!this.isValid())return this;at=this._isUTC?utcStartOfDate:localStartOfDate;switch(tt){case`year`:et=at(this.year()+1,0,1)-1;break;case`quarter`:et=at(this.year(),this.month()-this.month()%3+3,1)-1;break;case`month`:et=at(this.year(),this.month()+1,1)-1;break;case`week`:et=at(this.year(),this.month(),this.date()-this.weekday()+7)-1;break;case`isoWeek`:et=at(this.year(),this.month(),this.date()-(this.isoWeekday()-1)+7)-1;break;case`day`:case`date`:et=at(this.year(),this.month(),this.date()+1)-1;break;case`hour`:et=this._d.valueOf(),et+=MS_PER_HOUR-mod$1(et+(this._isUTC?0:this.utcOffset()*MS_PER_MINUTE),MS_PER_HOUR)-1;break;case`minute`:et=this._d.valueOf(),et+=MS_PER_MINUTE-mod$1(et,MS_PER_MINUTE)-1;break;case`second`:et=this._d.valueOf(),et+=MS_PER_SECOND-mod$1(et,MS_PER_SECOND)-1}return this._d.setTime(et),hooks.updateOffset(this,!0),this}function valueOf(){return this._d.valueOf()-(this._offset||0)*6e4}function unix(){return Math.floor(this.valueOf()/1e3)}function toDate(){return new Date(this.valueOf())}console.log(MS_PER_400_YEARS);
```
