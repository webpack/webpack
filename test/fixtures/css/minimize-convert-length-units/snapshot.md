## tokenizes: tokens

```
comment[0,152|2,150|0,2]/* whitespace[152,154] comment[154,188|156,186|154,156]/* whitespace[188,189] delim[189,190] ident[190,193] whitespace[193,194] left-curly-bracket[194,195] whitespace[195,196] ident[196,201] colon[201,202] whitespace[202,203] dimension[203,207|203,205|205,207]integer whitespace[207,208] right-curly-bracket[208,209] whitespace[209,210] comment[210,260|212,258|210,212]/* whitespace[260,261] delim[261,262] ident[262,265] whitespace[265,266] left-curly-bracket[266,267] whitespace[267,268] ident[268,273] colon[273,274] whitespace[274,275] dimension[275,280|275,278|278,280]integer whitespace[280,281] right-curly-bracket[281,282] whitespace[282,283] comment[283,334|285,332|283,285]/* whitespace[334,335] delim[335,336] ident[336,339] whitespace[339,340] left-curly-bracket[340,341] whitespace[341,342] ident[342,347] colon[347,348] whitespace[348,349] dimension[349,354|349,352|352,354]integer whitespace[354,355] right-curly-bracket[355,356] whitespace[356,357] comment[357,398|359,396|357,359]/* whitespace[398,399] delim[399,400] ident[400,403] whitespace[403,404] left-curly-bracket[404,405] whitespace[405,406] ident[406,411] colon[411,412] whitespace[412,413] dimension[413,417|413,415|415,417]integer whitespace[417,418] right-curly-bracket[418,419] whitespace[419,420] comment[420,478|422,476|420,422]/* whitespace[478,479] delim[479,480] ident[480,483] whitespace[483,484] left-curly-bracket[484,485] whitespace[485,486] ident[486,491] colon[491,492] whitespace[492,493] dimension[493,497|493,495|495,497]integer whitespace[497,498] right-curly-bracket[498,499] whitespace[499,500] comment[500,578|502,576|500,502]/* whitespace[578,579] delim[579,580] ident[580,583] whitespace[583,584] left-curly-bracket[584,585] whitespace[585,586] ident[586,591] colon[591,592] whitespace[592,593] dimension[593,597|593,595|595,597]integer whitespace[597,598] right-curly-bracket[598,599] whitespace[599,600] end=600
```

## parses: tree

```
Stylesheet[152,600]
  rules[0]: QualifiedRule[189,209] block[194,209]
    prelude[0]: Delim[189,190] value="."
    prelude[1]: Ident[190,193] value="t01"
    prelude[2]: Whitespace[193,194] value=" "
    declarations: Declaration[196,208] name="width" name[196,201] value[203,207]
      value: Dimension[203,207] name="px" value=16 integer name[205,207] value[203,205]
  rules[1]: QualifiedRule[261,282] block[266,282]
    prelude[0]: Delim[261,262] value="."
    prelude[1]: Ident[262,265] value="t02"
    prelude[2]: Whitespace[265,266] value=" "
    declarations: Declaration[268,281] name="width" name[268,273] value[275,280]
      value: Dimension[275,280] name="px" value=120 integer name[278,280] value[275,278]
  rules[2]: QualifiedRule[335,356] block[340,356]
    prelude[0]: Delim[335,336] value="."
    prelude[1]: Ident[336,339] value="t03"
    prelude[2]: Whitespace[339,340] value=" "
    declarations: Declaration[342,355] name="width" name[342,347] value[349,354]
      value: Dimension[349,354] name="px" value=192 integer name[352,354] value[349,352]
  rules[3]: QualifiedRule[399,419] block[404,419]
    prelude[0]: Delim[399,400] value="."
    prelude[1]: Ident[400,403] value="t04"
    prelude[2]: Whitespace[403,404] value=" "
    declarations: Declaration[406,418] name="width" name[406,411] value[413,417]
      value: Dimension[413,417] name="mm" value=10 integer name[415,417] value[413,415]
  rules[4]: QualifiedRule[479,499] block[484,499]
    prelude[0]: Delim[479,480] value="."
    prelude[1]: Ident[480,483] value="t05"
    prelude[2]: Whitespace[483,484] value=" "
    declarations: Declaration[486,498] name="width" name[486,491] value[493,497]
      value: Dimension[493,497] name="px" value=17 integer name[495,497] value[493,495]
  rules[5]: QualifiedRule[579,599] block[584,599]
    prelude[0]: Delim[579,580] value="."
    prelude[1]: Ident[580,583] value="t06"
    prelude[2]: Whitespace[583,584] value=" "
    declarations: Declaration[586,598] name="width" name[586,591] value[593,597]
      value: Dimension[593,597] name="em" value=16 integer name[595,597] value[593,595]
```

## prints {"mode":"minify"}: code

```
/*! sixteen pixels are one pica */.t01{width:16px}/*! one hundred twenty pixels are ninety points */.t02{width:120px}/*! one hundred ninety-two pixels are two inches */.t03{width:192px}/*! ten millimeters are one centimeter */.t04{width:10mm}/*! a length no other unit spells shorter keeps its own */.t05{width:17px}/*! a relative unit never converts: only the absolute ones are fixed ratios */.t06{width:16em}
```

## prints {"print":"cssMinify","environment":{"browsers":["and_chr 156","and_ff 159","and_qq 14.9","and_uc 15.5","android 156","chrome 156","chrome 155","chrome 154","chrome 153","chrome 152","chrome 151","chrome 150","chrome 109","edge 155","edge 154","edge 153","edge 152","firefox 159","firefox 158","firefox 156","firefox 155","firefox 153","ios_saf 27.0","ios_saf 26.6","ios_saf 26.5","ios_saf 18.5-18.7","kaios 3.0-3.1","kaios 2.5","op_mini all","op_mob 80","opera 135","opera 134","safari 27","safari 26.6","samsung 30","samsung 29"],"vendorPrefixes":true},"svg":false,"extractComments":false,"convertLengthUnits":true}: code

```
/*! sixteen pixels are one pica */.t01{width:1pc}/*! one hundred twenty pixels are ninety points */.t02{width:90pt}/*! one hundred ninety-two pixels are two inches */.t03{width:2in}/*! ten millimeters are one centimeter */.t04{width:1cm}/*! a length no other unit spells shorter keeps its own */.t05{width:17px}/*! a relative unit never converts: only the absolute ones are fixed ratios */.t06{width:16em}
── map
{"version":3,"file":"index.css","sources":["index.css"],"sourcesContent":["/* `optimization.minimize.css.convertLengthUnits` lets a length be rewritten\n   into a shorter unit it is exactly equal in — off by default, on here. */\n\n/*! sixteen pixels are one pica */\n.t01 { width: 16px }\n/*! one hundred twenty pixels are ninety points */\n.t02 { width: 120px }\n/*! one hundred ninety-two pixels are two inches */\n.t03 { width: 192px }\n/*! ten millimeters are one centimeter */\n.t04 { width: 10mm }\n/*! a length no other unit spells shorter keeps its own */\n.t05 { width: 17px }\n/*! a relative unit never converts: only the absolute ones are fixed ratios */\n.t06 { width: 16em }\n"],"names":[],"mappings":"kCAIA,iEAEA,mEAEA,wDAEA,yEAEA,8FAEA"}
```
