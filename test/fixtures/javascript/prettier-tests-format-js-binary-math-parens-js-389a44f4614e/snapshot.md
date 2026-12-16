## tokenizes: tokens

```
const[0,5] name[6,12] =[13,14] ([15,16] name[16,17] +/-[18,19] name[20,21] )[21,22] <</>>/>>>[23,26] num[27,28] ;[28,29] var[30,33] name[34,43] =[44,45] ([46,47] ([47,48] name[48,53] +/-[54,55] num[56,57] )[57,58] <</>>/>>>[59,62] name[63,68] )[68,69] &[70,71] name[72,76] ;[76,77] var[78,81] name[82,86] =[87,88] name[89,95] </>/<=/>=[96,97] name[98,102] ?[103,104] num[105,106] :[107,108] ([109,110] name[110,114] +/-[115,116] name[117,123] )[123,124] <</>>/>>>[125,127] name[128,133] ;[133,134] var[135,138] name[139,141] =[142,143] ([144,145] ([145,146] name[146,151] +/-[152,153] name[154,160] )[160,161] <</>>/>>>[162,164] name[165,170] )[170,171] +/-[172,173] num[174,175] ;[175,176] if[177,179] ([180,181] name[181,189] </>/<=/>=[190,191] num[192,193] <</>>/>>>[194,196] ([197,198] name[198,202] .[202,203] name[203,209] +/-[210,211] name[212,217] )[217,218] )[218,219] {[220,221] }[221,222] var[223,226] name[227,230] =[231,232] name[233,237] </>/<=/>=[238,239] name[240,244] ?[245,246] num[247,248] :[249,250] ([251,252] ([252,253] ([253,254] name[254,258] +/-[259,260] num[261,262] )[262,263] <</>>/>>>[264,267] name[268,273] )[273,274] <</>>/>>>[275,277] name[278,283] )[283,284] ;[284,285] name[286,290] =[291,292] num[293,294] +/-[295,296] ([297,298] num[298,299] *[300,301] ([302,303] name[303,304] [[304,305] num[305,306] ][306,307] <</>>/>>>[308,310] num[311,312] )[312,313] )[313,314] ;[314,315] name[316,324] =[325,326] ([327,328] ([328,329] ([329,330] name[330,331] [[331,332] num[332,333] ][333,334] <</>>/>>>[335,337] num[338,339] )[339,340] &[341,342] num[343,347]=255 )[347,348] |[349,350] ([351,352] name[352,353] [[353,354] num[354,355] ][355,356] <</>>/>>>[357,359] num[360,361] )[361,362] )[362,363] +/-[364,365] num[366,369] ;[369,370] name[371,379] =[380,381] ([382,383] ([383,384] name[384,385] [[385,386] num[386,387] ][387,388] &[389,390] num[391,395]=127 )[395,396] <</>>/>>>[397,399] num[400,402] )[402,403] |[404,405] ([406,407] name[407,408] [[408,409] num[409,410] ][410,411] <</>>/>>>[412,414] num[415,416] )[416,417] |[418,419] name[420,421] [[421,422] num[422,423] ][423,424] ;[424,425] num[427,428] /[429,430] num[431,432] *[433,434] num[435,437] /[438,439] num[440,441] +/-[442,443] num[444,445] ;[445,446] const[447,452] name[453,460] =[461,462] ([463,464] ([464,465] name[465,470] /[471,472] name[473,477] .[477,478] name[478,484] )[484,485] *[486,487] name[488,492] +/-[493,494] name[495,500] /[501,502] num[503,504] )[504,505] *[506,507] name[508,526] ([526,527] name[527,531] .[531,532] name[532,537] )[537,538] ;[538,539] const[540,545] name[546,553] =[554,555] ([556,557] ([557,558] name[558,563] /[564,565] name[566,570] .[570,571] name[571,576] )[576,577] *[578,579] name[580,584] +/-[585,586] name[587,592] /[593,594] num[595,596] )[596,597] *[598,599] name[600,618] ([618,619] name[619,623] .[623,624] name[624,629] )[629,630] ;[630,631] name[633,634] %[635,636] num[637,639] +/-[640,641] num[642,643] ;[643,644] name[645,646] *[647,648] name[649,650] %[651,652] num[653,655] ;[655,656] name[657,658] %[659,660] num[661,663] </>/<=/>=[664,665] num[666,667] ;[667,668] name[669,670] %[671,672] num[673,675] ==/!=/===/!==[676,678] num[679,680] ;[680,681] name[683,684] </>/<=/>=[685,686] name[687,688] </>/<=/>=[689,690] name[691,692] ;[692,693] ([694,695] name[695,696] </>/<=/>=[697,698] name[699,700] )[700,701] </>/<=/>=[702,703] name[704,705] ;[705,706] ([707,708] name[708,709] </>/<=/>=[710,711] name[712,713] )[713,714] </>/<=/>=[715,717] name[718,719] ;[719,720] ([721,722] name[722,723] </>/<=/>=[724,725] name[726,727] )[727,728] </>/<=/>=[729,730] name[731,732] ;[732,733] end=734
```

## parses: tree

```
Program[0,734] sourceType="module"
  body[0]: VariableDeclaration[0,29] kind="const"
    declarations: VariableDeclarator[6,28]
      id: Identifier[6,12] name="result"
      init: BinaryExpression[15,28] operator=">>>"
        left: BinaryExpression[16,21] operator="+"
          left: Identifier[16,17] name="a"
          right: Identifier[20,21] name="b"
        right: Literal[27,28] value=1 raw="1"
  body[1]: VariableDeclaration[30,77] kind="var"
    declarations: VariableDeclarator[34,76]
      id: Identifier[34,43] name="sizeIndex"
      init: BinaryExpression[46,76] operator="&"
        left: BinaryExpression[47,68] operator=">>>"
          left: BinaryExpression[48,57] operator="-"
            left: Identifier[48,53] name="index"
            right: Literal[56,57] value=1 raw="1"
          right: Identifier[63,68] name="level"
        right: Identifier[72,76] name="MASK"
  body[2]: VariableDeclaration[78,134] kind="var"
    declarations: VariableDeclarator[82,133]
      id: Identifier[82,86] name="from"
      init: ConditionalExpression[89,133]
        test: BinaryExpression[89,102] operator=">"
          left: Identifier[89,95] name="offset"
          right: Identifier[98,102] name="left"
        consequent: Literal[105,106] value=0 raw="0"
        alternate: BinaryExpression[109,133] operator=">>"
          left: BinaryExpression[110,123] operator="-"
            left: Identifier[110,114] name="left"
            right: Identifier[117,123] name="offset"
          right: Identifier[128,133] name="level"
  body[3]: VariableDeclaration[135,176] kind="var"
    declarations: VariableDeclarator[139,175]
      id: Identifier[139,141] name="to"
      init: BinaryExpression[144,175] operator="+"
        left: BinaryExpression[145,170] operator=">>"
          left: BinaryExpression[146,160] operator="-"
            left: Identifier[146,151] name="right"
            right: Identifier[154,160] name="offset"
          right: Identifier[165,170] name="level"
        right: Literal[174,175] value=1 raw="1"
  body[4]: IfStatement[177,222]
    test: BinaryExpression[181,218] operator="<"
      left: Identifier[181,189] name="rawIndex"
      right: BinaryExpression[192,218] operator="<<"
        left: Literal[192,193] value=1 raw="1"
        right: BinaryExpression[198,217] operator="+"
          left: MemberExpression[198,209]
            object: Identifier[198,202] name="list"
            property: Identifier[203,209] name="_level"
          right: Identifier[212,217] name="SHIFT"
    consequent: BlockStatement[220,222]
  body[5]: VariableDeclaration[223,285] kind="var"
    declarations: VariableDeclarator[227,284]
      id: Identifier[227,230] name="res"
      init: ConditionalExpression[233,284]
        test: BinaryExpression[233,244] operator="<"
          left: Identifier[233,237] name="size"
          right: Identifier[240,244] name="SIZE"
        consequent: Literal[247,248] value=0 raw="0"
        alternate: BinaryExpression[252,283] operator="<<"
          left: BinaryExpression[253,273] operator=">>>"
            left: BinaryExpression[254,262] operator="-"
              left: Identifier[254,258] name="size"
              right: Literal[261,262] value=1 raw="1"
            right: Identifier[268,273] name="SHIFT"
          right: Identifier[278,283] name="SHIFT"
  body[6]: ExpressionStatement[286,315]
    expression: AssignmentExpression[286,314] operator="="
      left: Identifier[286,290] name="sign"
      right: BinaryExpression[293,314] operator="-"
        left: Literal[293,294] value=1 raw="1"
        right: BinaryExpression[298,313] operator="*"
          left: Literal[298,299] value=2 raw="2"
          right: BinaryExpression[303,312] operator=">>"
            left: MemberExpression[303,307] computed
              object: Identifier[303,304] name="b"
              property: Literal[305,306] value=3 raw="3"
            right: Literal[311,312] value=7 raw="7"
  body[7]: ExpressionStatement[316,370]
    expression: AssignmentExpression[316,369] operator="="
      left: Identifier[316,324] name="exponent"
      right: BinaryExpression[327,369] operator="-"
        left: BinaryExpression[328,362] operator="|"
          left: BinaryExpression[329,347] operator="&"
            left: BinaryExpression[330,339] operator="<<"
              left: MemberExpression[330,334] computed
                object: Identifier[330,331] name="b"
                property: Literal[332,333] value=3 raw="3"
              right: Literal[338,339] value=1 raw="1"
            right: Literal[343,347] value=255 raw="0xff"
          right: BinaryExpression[352,361] operator=">>"
            left: MemberExpression[352,356] computed
              object: Identifier[352,353] name="b"
              property: Literal[354,355] value=2 raw="2"
            right: Literal[360,361] value=7 raw="7"
        right: Literal[366,369] value=127 raw="127"
  body[8]: ExpressionStatement[371,425]
    expression: AssignmentExpression[371,424] operator="="
      left: Identifier[371,379] name="mantissa"
      right: BinaryExpression[382,424] operator="|"
        left: BinaryExpression[382,417] operator="|"
          left: BinaryExpression[383,402] operator="<<"
            left: BinaryExpression[384,395] operator="&"
              left: MemberExpression[384,388] computed
                object: Identifier[384,385] name="b"
                property: Literal[386,387] value=2 raw="2"
              right: Literal[391,395] value=127 raw="0x7f"
            right: Literal[400,402] value=16 raw="16"
          right: BinaryExpression[407,416] operator="<<"
            left: MemberExpression[407,411] computed
              object: Identifier[407,408] name="b"
              property: Literal[409,410] value=1 raw="1"
            right: Literal[415,416] value=8 raw="8"
        right: MemberExpression[420,424] computed
          object: Identifier[420,421] name="b"
          property: Literal[422,423] value=0 raw="0"
  body[9]: ExpressionStatement[427,446]
    expression: BinaryExpression[427,445] operator="+"
      left: BinaryExpression[427,441] operator="/"
        left: BinaryExpression[427,437] operator="*"
          left: BinaryExpression[427,432] operator="/"
            left: Literal[427,428] value=2 raw="2"
            right: Literal[431,432] value=3 raw="3"
          right: Literal[435,437] value=10 raw="10"
        right: Literal[440,441] value=2 raw="2"
      right: Literal[444,445] value=2 raw="2"
  body[10]: VariableDeclaration[447,539] kind="const"
    declarations: VariableDeclarator[453,538]
      id: Identifier[453,460] name="rotateX"
      init: BinaryExpression[463,538] operator="*"
        left: BinaryExpression[464,504] operator="-"
          left: BinaryExpression[464,492] operator="*"
            left: BinaryExpression[465,484] operator="/"
              left: Identifier[465,470] name="RANGE"
              right: MemberExpression[473,484]
                object: Identifier[473,477] name="rect"
                property: Identifier[478,484] name="height"
            right: Identifier[488,492] name="refY"
          right: BinaryExpression[495,504] operator="/"
            left: Identifier[495,500] name="RANGE"
            right: Literal[503,504] value=2 raw="2"
        right: CallExpression[508,538]
          callee: Identifier[508,526] name="getXMultiplication"
          arguments: MemberExpression[527,537]
            object: Identifier[527,531] name="rect"
            property: Identifier[532,537] name="width"
  body[11]: VariableDeclaration[540,631] kind="const"
    declarations: VariableDeclarator[546,630]
      id: Identifier[546,553] name="rotateY"
      init: BinaryExpression[556,630] operator="*"
        left: BinaryExpression[557,596] operator="-"
          left: BinaryExpression[557,584] operator="*"
            left: BinaryExpression[558,576] operator="/"
              left: Identifier[558,563] name="RANGE"
              right: MemberExpression[566,576]
                object: Identifier[566,570] name="rect"
                property: Identifier[571,576] name="width"
            right: Identifier[580,584] name="refX"
          right: BinaryExpression[587,596] operator="/"
            left: Identifier[587,592] name="RANGE"
            right: Literal[595,596] value=2 raw="2"
        right: CallExpression[600,630]
          callee: Identifier[600,618] name="getYMultiplication"
          arguments: MemberExpression[619,629]
            object: Identifier[619,623] name="rect"
            property: Identifier[624,629] name="width"
  body[12]: ExpressionStatement[633,644]
    expression: BinaryExpression[633,643] operator="-"
      left: BinaryExpression[633,639] operator="%"
        left: Identifier[633,634] name="a"
        right: Literal[637,639] value=10 raw="10"
      right: Literal[642,643] value=5 raw="5"
  body[13]: ExpressionStatement[645,656]
    expression: BinaryExpression[645,655] operator="%"
      left: BinaryExpression[645,650] operator="*"
        left: Identifier[645,646] name="a"
        right: Identifier[649,650] name="b"
      right: Literal[653,655] value=10 raw="10"
  body[14]: ExpressionStatement[657,668]
    expression: BinaryExpression[657,667] operator=">"
      left: BinaryExpression[657,663] operator="%"
        left: Identifier[657,658] name="a"
        right: Literal[661,663] value=10 raw="10"
      right: Literal[666,667] value=5 raw="5"
  body[15]: ExpressionStatement[669,681]
    expression: BinaryExpression[669,680] operator="=="
      left: BinaryExpression[669,675] operator="%"
        left: Identifier[669,670] name="a"
        right: Literal[673,675] value=10 raw="10"
      right: Literal[679,680] value=0 raw="0"
  body[16]: ExpressionStatement[683,693]
    expression: BinaryExpression[683,692] operator=">"
      left: BinaryExpression[683,688] operator="<"
        left: Identifier[683,684] name="a"
        right: Identifier[687,688] name="b"
      right: Identifier[691,692] name="c"
  body[17]: ExpressionStatement[694,706]
    expression: BinaryExpression[694,705] operator=">"
      left: BinaryExpression[695,700] operator="<"
        left: Identifier[695,696] name="a"
        right: Identifier[699,700] name="b"
      right: Identifier[704,705] name="c"
  body[18]: ExpressionStatement[707,720]
    expression: BinaryExpression[707,719] operator=">="
      left: BinaryExpression[708,713] operator="<"
        left: Identifier[708,709] name="a"
        right: Identifier[712,713] name="b"
      right: Identifier[718,719] name="c"
  body[19]: ExpressionStatement[721,733]
    expression: BinaryExpression[721,732] operator=">"
      left: BinaryExpression[722,727] operator=">"
        left: Identifier[722,723] name="a"
        right: Identifier[726,727] name="b"
      right: Identifier[731,732] name="c"
```

## prints {"mode":"beautify"}: code

```
const result = a + b >>> 1;
var sizeIndex = index - 1 >>> level & MASK;
var from = offset > left ? 0 : left - offset >> level;
var to = (right - offset >> level) + 1;
if (rawIndex < 1 << list._level + SHIFT) {}
var res = size < SIZE ? 0 : size - 1 >>> SHIFT << SHIFT;
sign = 1 - 2 * (b[3] >> 7);
exponent = (b[3] << 1 & 255 | b[2] >> 7) - 127;
mantissa = (b[2] & 127) << 16 | b[1] << 8 | b[0];

2 / 3 * 10 / 2 + 2;
const rotateX =
  (RANGE / rect.height * refY - RANGE / 2) * getXMultiplication(rect.width);
const rotateY =
  (RANGE / rect.width * refX - RANGE / 2) * getYMultiplication(rect.width);

a % 10 - 5;
a * b % 10;
a % 10 > 5;
a % 10 == 0;

a < b > c;
a < b > c;
a < b >= c;
a > b > c;
```

## prints {"mode":"minify"}: code

```
const result=a+b>>>1;var sizeIndex=index-1>>>level&MASK;var from=offset>left?0:left-offset>>level;var to=(right-offset>>level)+1;if(rawIndex<1<<list._level+SHIFT){}var res=size<SIZE?0:size-1>>>SHIFT<<SHIFT;sign=1-2*(b[3]>>7);exponent=(b[3]<<1&255|b[2]>>7)-127;mantissa=(b[2]&127)<<16|b[1]<<8|b[0];2/3*10/2+2;const rotateX=(RANGE/rect.height*refY-RANGE/2)*getXMultiplication(rect.width);const rotateY=(RANGE/rect.width*refX-RANGE/2)*getYMultiplication(rect.width);a%10-5;a*b%10;a%10>5;a%10==0;a<b>c;a<b>c;a<b>=c;a>b>c;
```

## prints {"mode":"copy"}: code

```
const result = (a + b) >>> 1;
var sizeIndex = ((index - 1) >>> level) & MASK;
var from = offset > left ? 0 : (left - offset) >> level;
var to = ((right - offset) >> level) + 1;
if (rawIndex < 1 << (list._level + SHIFT)) {}
var res = size < SIZE ? 0 : (((size - 1) >>> SHIFT) << SHIFT);
sign = 1 - (2 * (b[3] >> 7));
exponent = (((b[3] << 1) & 0xff) | (b[2] >> 7)) - 127;
mantissa = ((b[2] & 0x7f) << 16) | (b[1] << 8) | b[0];

2 / 3 * 10 / 2 + 2;
const rotateX = ((RANGE / rect.height) * refY - RANGE / 2) * getXMultiplication(rect.width);
const rotateY = ((RANGE / rect.width) * refX - RANGE / 2) * getYMultiplication(rect.width);

a % 10 - 5;
a * b % 10;
a % 10 > 5;
a % 10 == 0;

a < b > c;
(a < b) > c;
(a < b) >= c;
(a > b) > c;

```
