## tokenizes: tokens

```
name[0,7] .[7,8] name[8,21] =[22,23] function[24,32] ([33,34] name[34,39] )[39,40] {[41,42] return[44,50] string[51,53|52,52]="" +/-[54,55] ([56,57] string[57,59|58,58]="" +/-[60,61] name[62,67] +/-[68,69] string[70,73|71,72]="c" )[73,74] ;[74,75] }[76,77] ;[77,78] name[79,86] .[86,87] name[87,101] =[102,103] function[104,112] ([113,114] name[114,119] )[119,120] {[121,122] return[124,130] string[131,135|132,134]="a'" +/-[136,137] ([138,139] string[139,143|140,142]="b\"" +/-[144,145] name[146,151] +/-[152,153] string[154,157|155,156]="c" )[157,158] ;[158,159] }[160,161] ;[161,162] name[163,170] .[170,171] name[171,186] =[187,188] function[189,197] ([198,199] name[199,204] )[204,205] {[206,207] return[209,215] string[216,223|217,222]="a\\\n" +/-[224,225] ([226,227] string[227,232|228,231]="b\t" +/-[233,234] name[235,240] +/-[241,242] string[243,246|244,245]="c" )[246,247] ;[247,248] }[249,250] ;[250,251] name[252,259] .[259,260] name[260,275] =[276,277] function[278,286] ([287,288] name[288,293] )[293,294] {[295,296] return[298,304] string[305,314|306,313]="α " +/-[315,316] ([317,318] string[318,322|319,321]="😀" +/-[323,324] name[325,330] +/-[331,332] string[333,336|334,335]="c" )[336,337] ;[337,338] }[339,340] ;[340,341] name[342,349] .[349,350] name[350,367] =[368,369] function[370,378] ([379,380] name[380,385] )[385,386] {[387,388] return[390,396] string[397,405|398,404]="\ud800" +/-[406,407] ([408,409] string[409,417|410,416]="\udfff" +/-[418,419] name[420,425] +/-[426,427] string[428,431|429,430]="c" )[431,432] ;[432,433] }[434,435] ;[435,436] name[437,444] .[444,445] name[445,465] =[466,467] function[468,476] ([477,478] name[478,483] )[483,484] {[485,486] return[488,494] string[495,501|496,500]="${x}" +/-[502,503] ([504,505] string[505,508|506,507]="`" +/-[509,510] name[511,516] +/-[517,518] string[519,522|520,521]="c" )[522,523] ;[523,524] }[525,526] ;[526,527] name[528,535] .[535,536] name[536,539] ([539,540] name[540,544] .[544,545] name[545,554] ([554,555] name[555,562] .[562,563] name[563,576] ([576,577] string[577,580|578,579]="X" )[580,581] )[581,582] )[582,583] ;[583,584] name[585,592] .[592,593] name[593,596] ([596,597] name[597,601] .[601,602] name[602,611] ([611,612] name[612,619] .[619,620] name[620,634] ([634,635] string[635,638|636,637]="X" )[638,639] )[639,640] )[640,641] ;[641,642] name[643,650] .[650,651] name[651,654] ([654,655] name[655,659] .[659,660] name[660,669] ([669,670] name[670,677] .[677,678] name[678,693] ([693,694] string[694,697|695,696]="X" )[697,698] )[698,699] )[699,700] ;[700,701] name[702,709] .[709,710] name[710,713] ([713,714] name[714,718] .[718,719] name[719,728] ([728,729] name[729,736] .[736,737] name[737,752] ([752,753] string[753,756|754,755]="X" )[756,757] )[757,758] )[758,759] ;[759,760] name[761,768] .[768,769] name[769,772] ([772,773] name[773,777] .[777,778] name[778,787] ([787,788] name[788,795] .[795,796] name[796,813] ([813,814] string[814,817|815,816]="X" )[817,818] )[818,819] )[819,820] ;[820,821] name[822,829] .[829,830] name[830,833] ([833,834] name[834,838] .[838,839] name[839,848] ([848,849] name[849,856] .[856,857] name[857,877] ([877,878] string[878,881|879,880]="X" )[881,882] )[882,883] )[883,884] ;[884,885] name[887,894] .[894,895] name[895,915] =[916,917] function[918,926] ([927,928] name[928,933] )[933,934] {[935,936] return[938,944] string[945,947|946,946]="" +/-[948,949] ([950,951] string[951,953|952,952]="" +/-[954,955] name[956,961] +/-[962,963] num[964,965] )[965,966] ;[966,967] }[968,969] ;[969,970] name[971,978] .[978,979] name[979,982] ([982,983] name[983,987] .[987,988] name[988,997] ([997,998] name[998,1005] .[1005,1006] name[1006,1026] ([1026,1027] num[1027,1028] )[1028,1029] )[1029,1030] )[1030,1031] ;[1031,1032] end=1033
```

## parses: tree

```
Program[0,1033] sourceType="module"
  body[0]: ExpressionStatement[0,78]
    expression: AssignmentExpression[0,77] operator="="
      left: MemberExpression[0,21]
        object: Identifier[0,7] name="console"
        property: Identifier[8,21] name="rotationEmpty"
      right: FunctionExpression[24,77]
        params: Identifier[34,39] name="value"
        body: BlockStatement[41,77]
          body: ReturnStatement[44,75]
            argument: BinaryExpression[51,74] operator="+"
              left: Literal[51,53] raw="\"\""
              right: BinaryExpression[57,73] operator="+"
                left: BinaryExpression[57,67] operator="+"
                  left: Literal[57,59] raw="\"\""
                  right: Identifier[62,67] name="value"
                right: Literal[70,73] value="c" raw="\"c\""
  body[1]: ExpressionStatement[79,162]
    expression: AssignmentExpression[79,161] operator="="
      left: MemberExpression[79,101]
        object: Identifier[79,86] name="console"
        property: Identifier[87,101] name="rotationQuotes"
      right: FunctionExpression[104,161]
        params: Identifier[114,119] name="value"
        body: BlockStatement[121,161]
          body: ReturnStatement[124,159]
            argument: BinaryExpression[131,158] operator="+"
              left: Literal[131,135] value="a'" raw="\"a'\""
              right: BinaryExpression[139,157] operator="+"
                left: BinaryExpression[139,151] operator="+"
                  left: Literal[139,143] value="b\"" raw="'b\"'"
                  right: Identifier[146,151] name="value"
                right: Literal[154,157] value="c" raw="\"c\""
  body[2]: ExpressionStatement[163,251]
    expression: AssignmentExpression[163,250] operator="="
      left: MemberExpression[163,186]
        object: Identifier[163,170] name="console"
        property: Identifier[171,186] name="rotationEscapes"
      right: FunctionExpression[189,250]
        params: Identifier[199,204] name="value"
        body: BlockStatement[206,250]
          body: ReturnStatement[209,248]
            argument: BinaryExpression[216,247] operator="+"
              left: Literal[216,223] value="a\\\n" raw="\"a\\\\\\n\""
              right: BinaryExpression[227,246] operator="+"
                left: BinaryExpression[227,240] operator="+"
                  left: Literal[227,232] value="b\t" raw="\"b\\t\""
                  right: Identifier[235,240] name="value"
                right: Literal[243,246] value="c" raw="\"c\""
  body[3]: ExpressionStatement[252,341]
    expression: AssignmentExpression[252,340] operator="="
      left: MemberExpression[252,275]
        object: Identifier[252,259] name="console"
        property: Identifier[260,275] name="rotationUnicode"
      right: FunctionExpression[278,340]
        params: Identifier[288,293] name="value"
        body: BlockStatement[295,340]
          body: ReturnStatement[298,338]
            argument: BinaryExpression[305,337] operator="+"
              left: Literal[305,314] value="α " raw="\"α\\u2028\""
              right: BinaryExpression[318,336] operator="+"
                left: BinaryExpression[318,330] operator="+"
                  left: Literal[318,322] value="😀" raw="\"😀\""
                  right: Identifier[325,330] name="value"
                right: Literal[333,336] value="c" raw="\"c\""
  body[4]: ExpressionStatement[342,436]
    expression: AssignmentExpression[342,435] operator="="
      left: MemberExpression[342,367]
        object: Identifier[342,349] name="console"
        property: Identifier[350,367] name="rotationSurrogate"
      right: FunctionExpression[370,435]
        params: Identifier[380,385] name="value"
        body: BlockStatement[387,435]
          body: ReturnStatement[390,433]
            argument: BinaryExpression[397,432] operator="+"
              left: Literal[397,405] value="\ud800" raw="\"\\ud800\""
              right: BinaryExpression[409,431] operator="+"
                left: BinaryExpression[409,425] operator="+"
                  left: Literal[409,417] value="\udfff" raw="\"\\udfff\""
                  right: Identifier[420,425] name="value"
                right: Literal[428,431] value="c" raw="\"c\""
  body[5]: ExpressionStatement[437,527]
    expression: AssignmentExpression[437,526] operator="="
      left: MemberExpression[437,465]
        object: Identifier[437,444] name="console"
        property: Identifier[445,465] name="rotationTemplateText"
      right: FunctionExpression[468,526]
        params: Identifier[478,483] name="value"
        body: BlockStatement[485,526]
          body: ReturnStatement[488,524]
            argument: BinaryExpression[495,523] operator="+"
              left: Literal[495,501] value="${x}" raw="\"${x}\""
              right: BinaryExpression[505,522] operator="+"
                left: BinaryExpression[505,516] operator="+"
                  left: Literal[505,508] value="`" raw="\"`\""
                  right: Identifier[511,516] name="value"
                right: Literal[519,522] value="c" raw="\"c\""
  body[6]: ExpressionStatement[528,584]
    expression: CallExpression[528,583]
      callee: MemberExpression[528,539]
        object: Identifier[528,535] name="console"
        property: Identifier[536,539] name="log"
      arguments: CallExpression[540,582]
        callee: MemberExpression[540,554]
          object: Identifier[540,544] name="JSON"
          property: Identifier[545,554] name="stringify"
        arguments: CallExpression[555,581]
          callee: MemberExpression[555,576]
            object: Identifier[555,562] name="console"
            property: Identifier[563,576] name="rotationEmpty"
          arguments: Literal[577,580] value="X" raw="\"X\""
  body[7]: ExpressionStatement[585,642]
    expression: CallExpression[585,641]
      callee: MemberExpression[585,596]
        object: Identifier[585,592] name="console"
        property: Identifier[593,596] name="log"
      arguments: CallExpression[597,640]
        callee: MemberExpression[597,611]
          object: Identifier[597,601] name="JSON"
          property: Identifier[602,611] name="stringify"
        arguments: CallExpression[612,639]
          callee: MemberExpression[612,634]
            object: Identifier[612,619] name="console"
            property: Identifier[620,634] name="rotationQuotes"
          arguments: Literal[635,638] value="X" raw="\"X\""
  body[8]: ExpressionStatement[643,701]
    expression: CallExpression[643,700]
      callee: MemberExpression[643,654]
        object: Identifier[643,650] name="console"
        property: Identifier[651,654] name="log"
      arguments: CallExpression[655,699]
        callee: MemberExpression[655,669]
          object: Identifier[655,659] name="JSON"
          property: Identifier[660,669] name="stringify"
        arguments: CallExpression[670,698]
          callee: MemberExpression[670,693]
            object: Identifier[670,677] name="console"
            property: Identifier[678,693] name="rotationEscapes"
          arguments: Literal[694,697] value="X" raw="\"X\""
  body[9]: ExpressionStatement[702,760]
    expression: CallExpression[702,759]
      callee: MemberExpression[702,713]
        object: Identifier[702,709] name="console"
        property: Identifier[710,713] name="log"
      arguments: CallExpression[714,758]
        callee: MemberExpression[714,728]
          object: Identifier[714,718] name="JSON"
          property: Identifier[719,728] name="stringify"
        arguments: CallExpression[729,757]
          callee: MemberExpression[729,752]
            object: Identifier[729,736] name="console"
            property: Identifier[737,752] name="rotationUnicode"
          arguments: Literal[753,756] value="X" raw="\"X\""
  body[10]: ExpressionStatement[761,821]
    expression: CallExpression[761,820]
      callee: MemberExpression[761,772]
        object: Identifier[761,768] name="console"
        property: Identifier[769,772] name="log"
      arguments: CallExpression[773,819]
        callee: MemberExpression[773,787]
          object: Identifier[773,777] name="JSON"
          property: Identifier[778,787] name="stringify"
        arguments: CallExpression[788,818]
          callee: MemberExpression[788,813]
            object: Identifier[788,795] name="console"
            property: Identifier[796,813] name="rotationSurrogate"
          arguments: Literal[814,817] value="X" raw="\"X\""
  body[11]: ExpressionStatement[822,885]
    expression: CallExpression[822,884]
      callee: MemberExpression[822,833]
        object: Identifier[822,829] name="console"
        property: Identifier[830,833] name="log"
      arguments: CallExpression[834,883]
        callee: MemberExpression[834,848]
          object: Identifier[834,838] name="JSON"
          property: Identifier[839,848] name="stringify"
        arguments: CallExpression[849,882]
          callee: MemberExpression[849,877]
            object: Identifier[849,856] name="console"
            property: Identifier[857,877] name="rotationTemplateText"
          arguments: Literal[878,881] value="X" raw="\"X\""
  body[12]: ExpressionStatement[887,970]
    expression: AssignmentExpression[887,969] operator="="
      left: MemberExpression[887,915]
        object: Identifier[887,894] name="console"
        property: Identifier[895,915] name="rotationEmptyNumeric"
      right: FunctionExpression[918,969]
        params: Identifier[928,933] name="value"
        body: BlockStatement[935,969]
          body: ReturnStatement[938,967]
            argument: BinaryExpression[945,966] operator="+"
              left: Literal[945,947] raw="\"\""
              right: BinaryExpression[951,965] operator="+"
                left: BinaryExpression[951,961] operator="+"
                  left: Literal[951,953] raw="\"\""
                  right: Identifier[956,961] name="value"
                right: Literal[964,965] value=3 raw="3"
  body[13]: ExpressionStatement[971,1032]
    expression: CallExpression[971,1031]
      callee: MemberExpression[971,982]
        object: Identifier[971,978] name="console"
        property: Identifier[979,982] name="log"
      arguments: CallExpression[983,1030]
        callee: MemberExpression[983,997]
          object: Identifier[983,987] name="JSON"
          property: Identifier[988,997] name="stringify"
        arguments: CallExpression[998,1029]
          callee: MemberExpression[998,1026]
            object: Identifier[998,1005] name="console"
            property: Identifier[1006,1026] name="rotationEmptyNumeric"
          arguments: Literal[1027,1028] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
console.rotationEmpty = function (value) {
  return "" + ("" + value + "c");
};
console.rotationQuotes = function (value) {
  return "a'" + ('b"' + value + "c");
};
console.rotationEscapes = function (value) {
  return "a\\\n" + ("b\t" + value + "c");
};
console.rotationUnicode = function (value) {
  return "α\u2028" + ("😀" + value + "c");
};
console.rotationSurrogate = function (value) {
  return "\ud800" + ("\udfff" + value + "c");
};
console.rotationTemplateText = function (value) {
  return "${x}" + ("`" + value + "c");
};
console.log(JSON.stringify(console.rotationEmpty("X")));
console.log(JSON.stringify(console.rotationQuotes("X")));
console.log(JSON.stringify(console.rotationEscapes("X")));
console.log(JSON.stringify(console.rotationUnicode("X")));
console.log(JSON.stringify(console.rotationSurrogate("X")));
console.log(JSON.stringify(console.rotationTemplateText("X")));

console.rotationEmptyNumeric = function (value) {
  return "" + ("" + value + 3);
};
console.log(JSON.stringify(console.rotationEmptyNumeric(2)));
```

## prints {"mode":"minify"}: code

```
console.rotationEmpty=function(value){return""+(""+value+"c")};console.rotationQuotes=function(value){return"a'"+('b"'+value+"c")};console.rotationEscapes=function(value){return"a\\\n"+("b\t"+value+"c")};console.rotationUnicode=function(value){return"α\u2028"+("😀"+value+"c")};console.rotationSurrogate=function(value){return"\ud800"+("\udfff"+value+"c")};console.rotationTemplateText=function(value){return"${x}"+("`"+value+"c")};console.log(JSON.stringify(console.rotationEmpty("X")));console.log(JSON.stringify(console.rotationQuotes("X")));console.log(JSON.stringify(console.rotationEscapes("X")));console.log(JSON.stringify(console.rotationUnicode("X")));console.log(JSON.stringify(console.rotationSurrogate("X")));console.log(JSON.stringify(console.rotationTemplateText("X")));console.rotationEmptyNumeric=function(value){return""+(""+value+3)};console.log(JSON.stringify(console.rotationEmptyNumeric(2)));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"sourceType":"script","module":false}: code

```
console.rotationEmpty=function(value){return""+(value+"c")},console.rotationQuotes=function(value){return"a'b\""+value+"c"},console.rotationEscapes=function(value){return"a\\\nb\t"+value+"c"},console.rotationUnicode=function(value){return"α\u2028😀"+value+"c"},console.rotationSurrogate=function(value){return"𐏿"+value+"c"},console.rotationTemplateText=function(value){return"${x}`"+value+"c"},console.log(JSON.stringify(console.rotationEmpty("X"))),console.log(JSON.stringify(console.rotationQuotes("X"))),console.log(JSON.stringify(console.rotationEscapes("X"))),console.log(JSON.stringify(console.rotationUnicode("X"))),console.log(JSON.stringify(console.rotationSurrogate("X"))),console.log(JSON.stringify(console.rotationTemplateText("X"))),console.rotationEmptyNumeric=function(value){return""+value+3},console.log(JSON.stringify(console.rotationEmptyNumeric(2)));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"sourceType":"module","module":true}: code

```
console.rotationEmpty=function(o){return""+(o+"c")},console.rotationQuotes=function(o){return"a'b\""+o+"c"},console.rotationEscapes=function(o){return"a\\\nb\t"+o+"c"},console.rotationUnicode=function(o){return"α\u2028😀"+o+"c"},console.rotationSurrogate=function(o){return"𐏿"+o+"c"},console.rotationTemplateText=function(o){return"${x}`"+o+"c"},console.log(JSON.stringify(console.rotationEmpty("X"))),console.log(JSON.stringify(console.rotationQuotes("X"))),console.log(JSON.stringify(console.rotationEscapes("X"))),console.log(JSON.stringify(console.rotationUnicode("X"))),console.log(JSON.stringify(console.rotationSurrogate("X"))),console.log(JSON.stringify(console.rotationTemplateText("X"))),console.rotationEmptyNumeric=function(o){return""+o+3},console.log(JSON.stringify(console.rotationEmptyNumeric(2)));
```

## prints {"mode":"copy"}: code

```
console.rotationEmpty = function (value) {
	return "" + ("" + value + "c");
};
console.rotationQuotes = function (value) {
	return "a'" + ('b"' + value + "c");
};
console.rotationEscapes = function (value) {
	return "a\\\n" + ("b\t" + value + "c");
};
console.rotationUnicode = function (value) {
	return "α\u2028" + ("😀" + value + "c");
};
console.rotationSurrogate = function (value) {
	return "\ud800" + ("\udfff" + value + "c");
};
console.rotationTemplateText = function (value) {
	return "${x}" + ("`" + value + "c");
};
console.log(JSON.stringify(console.rotationEmpty("X")));
console.log(JSON.stringify(console.rotationQuotes("X")));
console.log(JSON.stringify(console.rotationEscapes("X")));
console.log(JSON.stringify(console.rotationUnicode("X")));
console.log(JSON.stringify(console.rotationSurrogate("X")));
console.log(JSON.stringify(console.rotationTemplateText("X")));

console.rotationEmptyNumeric = function (value) {
	return "" + ("" + value + 3);
};
console.log(JSON.stringify(console.rotationEmptyNumeric(2)));

```

## prints {"mode":"minify","compress":false,"sourceType":"script","module":false,"mangle":true}: code

```
console.rotationEmpty=function(o){return""+(""+o+"c")};console.rotationQuotes=function(o){return"a'"+('b"'+o+"c")};console.rotationEscapes=function(o){return"a\\\n"+("b\t"+o+"c")};console.rotationUnicode=function(o){return"α\u2028"+("😀"+o+"c")};console.rotationSurrogate=function(o){return"\ud800"+("\udfff"+o+"c")};console.rotationTemplateText=function(o){return"${x}"+("`"+o+"c")};console.log(JSON.stringify(console.rotationEmpty("X")));console.log(JSON.stringify(console.rotationQuotes("X")));console.log(JSON.stringify(console.rotationEscapes("X")));console.log(JSON.stringify(console.rotationUnicode("X")));console.log(JSON.stringify(console.rotationSurrogate("X")));console.log(JSON.stringify(console.rotationTemplateText("X")));console.rotationEmptyNumeric=function(o){return""+(""+o+3)};console.log(JSON.stringify(console.rotationEmptyNumeric(2)));
```

## prints {"mode":"minify","compress":{"toplevel":true},"format":{"ascii_only":true},"sourceType":"script","module":false,"mangle":false}: code

```
console.rotationEmpty=function(value){return""+(value+"c")},console.rotationQuotes=function(value){return"a'b\""+value+"c"},console.rotationEscapes=function(value){return"a\\\nb\t"+value+"c"},console.rotationUnicode=function(value){return"\u03b1\u2028\ud83d\ude00"+value+"c"},console.rotationSurrogate=function(value){return"\ud800\udfff"+value+"c"},console.rotationTemplateText=function(value){return"${x}`"+value+"c"},console.log(JSON.stringify(console.rotationEmpty("X"))),console.log(JSON.stringify(console.rotationQuotes("X"))),console.log(JSON.stringify(console.rotationEscapes("X"))),console.log(JSON.stringify(console.rotationUnicode("X"))),console.log(JSON.stringify(console.rotationSurrogate("X"))),console.log(JSON.stringify(console.rotationTemplateText("X"))),console.rotationEmptyNumeric=function(value){return""+value+3},console.log(JSON.stringify(console.rotationEmptyNumeric(2)));
```

## prints {"mode":"minify","compress":{"toplevel":true},"format":{"ascii_only":true},"sourceType":"script","module":false,"mangle":true}: code

```
console.rotationEmpty=function(o){return""+(o+"c")},console.rotationQuotes=function(o){return"a'b\""+o+"c"},console.rotationEscapes=function(o){return"a\\\nb\t"+o+"c"},console.rotationUnicode=function(o){return"\u03b1\u2028\ud83d\ude00"+o+"c"},console.rotationSurrogate=function(o){return"\ud800\udfff"+o+"c"},console.rotationTemplateText=function(o){return"${x}`"+o+"c"},console.log(JSON.stringify(console.rotationEmpty("X"))),console.log(JSON.stringify(console.rotationQuotes("X"))),console.log(JSON.stringify(console.rotationEscapes("X"))),console.log(JSON.stringify(console.rotationUnicode("X"))),console.log(JSON.stringify(console.rotationSurrogate("X"))),console.log(JSON.stringify(console.rotationTemplateText("X"))),console.rotationEmptyNumeric=function(o){return""+o+3},console.log(JSON.stringify(console.rotationEmptyNumeric(2)));
```
