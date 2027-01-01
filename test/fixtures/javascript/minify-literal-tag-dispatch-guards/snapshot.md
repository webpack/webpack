## tokenizes: tokens

```
function[0,8] name[9,17] ([17,18] name[18,23] )[23,24] {[25,26] return[31,37] name[38,43] ==/!=/===/!==[44,47] string[48,57|49,56]="loading" ?[58,59] num[60,61] :[62,63] name[64,69] ==/!=/===/!==[70,73] string[74,81|75,80]="error" ?[82,83] num[84,85] :[86,87] num[88,89] ;[89,90] }[91,92] function[93,101] name[102,109] ([109,110] name[110,115] )[115,116] {[117,118] return[123,129] name[130,135] ==/!=/===/!==[136,139] string[140,149|141,148]="loading" ?[150,151] string[152,157|153,156]="yes" :[158,159] name[160,165] ==/!=/===/!==[166,169] string[170,177|171,176]="error" ?[178,179] string[180,184|181,183]="no" :[185,186] string[187,194|188,193]="other" ;[194,195] }[196,197] function[198,206] name[207,214] ([214,215] name[215,220] )[220,221] {[222,223] return[228,234] name[235,240] ==/!=/===/!==[241,244] string[245,254|246,253]="loading" ?[255,256] num[257,258] :[259,260] name[261,266] ==/!=/===/!==[267,270] string[271,278|272,277]="error" ?[279,280] num[281,282] :[283,284] num[285,286] ;[286,287] }[288,289] var[290,293] name[294,302] =[303,304] {[305,306] name[311,318] :[318,319] function[320,328] ([329,330] )[330,331] {[332,333] throw[334,339] new[340,343] name[344,349] ([349,350] string[350,373|351,372]="unexpected conversion" )[373,374] ;[374,375] }[376,377] ,[377,378] name[383,391] :[391,392] function[393,401] ([402,403] )[403,404] {[405,406] throw[407,412] new[413,416] name[417,422] ([422,423] string[423,446|424,445]="unexpected conversion" )[446,447] ;[447,448] }[449,450] }[451,452] ;[452,453] var[454,457] name[458,464] =[465,466] [[467,468] string[468,477|469,476]="loading" ,[477,478] string[479,486|480,485]="error" ,[486,487] string[488,495|489,494]="other" ,[495,496] null[497,501] ,[501,502] name[503,512] ,[512,513] num[514,515] ,[515,516] false[517,522] ,[522,523] name[524,532] ,[532,533] name[534,540] ([540,541] string[541,544|542,543]="s" )[544,545] ][545,546] ;[546,547] name[548,555] .[555,556] name[556,559] ([559,560] name[560,566] .[566,567] name[567,570] ([570,571] name[571,579] )[579,580] .[580,581] name[581,585] ([585,586] string[586,589|587,588]="," )[589,590] )[590,591] ;[591,592] name[593,600] .[600,601] name[601,604] ([604,605] name[605,611] .[611,612] name[612,615] ([615,616] name[616,623] )[623,624] .[624,625] name[625,629] ([629,630] string[630,633|631,632]="," )[633,634] )[634,635] ;[635,636] name[637,644] .[644,645] name[645,648] ([648,649] name[649,655] .[655,656] name[656,659] ([659,660] name[660,667] )[667,668] .[668,669] name[669,673] ([673,674] string[674,677|675,676]="," )[677,678] )[678,679] ;[679,680] function[681,689] name[690,699] ([699,700] name[700,705] )[705,706] {[707,708] return[713,719] name[720,725] ==/!=/===/!==[726,729] string[730,739|731,738]="loading" ?[740,741] name[742,747] ([747,748] )[748,749] :[750,751] name[752,757] ==/!=/===/!==[758,761] string[762,769|763,768]="error" ?[770,771] name[772,778] ([778,779] )[779,780] :[781,782] name[783,787] ([787,788] )[788,789] ;[789,790] }[791,792] function[793,801] name[802,807] ([807,808] )[808,809] {[810,811] return[812,818] num[819,820] ;[820,821] }[822,823] function[824,832] name[833,839] ([839,840] )[840,841] {[842,843] return[844,850] num[851,852] ;[852,853] }[854,855] function[856,864] name[865,869] ([869,870] )[870,871] {[872,873] return[874,880] num[881,882] ;[882,883] }[884,885] name[886,893] .[893,894] name[894,897] ([897,898] name[898,904] .[904,905] name[905,908] ([908,909] name[909,918] )[918,919] .[919,920] name[920,924] ([924,925] string[925,928|926,927]="," )[928,929] )[929,930] ;[930,931] end=932
```

## parses: tree

```
Program[0,932] sourceType="module"
  body[0]: FunctionDeclaration[0,92]
    id: Identifier[9,17] name="classify"
    params: Identifier[18,23] name="value"
    body: BlockStatement[25,92]
      body: ReturnStatement[31,90]
        argument: ConditionalExpression[38,89]
          test: BinaryExpression[38,57] operator="==="
            left: Identifier[38,43] name="value"
            right: Literal[48,57] value="loading" raw="\"loading\""
          consequent: Literal[60,61] value=1 raw="1"
          alternate: ConditionalExpression[64,89]
            test: BinaryExpression[64,81] operator="==="
              left: Identifier[64,69] name="value"
              right: Literal[74,81] value="error" raw="\"error\""
            consequent: Literal[84,85] value=2 raw="2"
            alternate: Literal[88,89] value=3 raw="3"
  body[1]: FunctionDeclaration[93,197]
    id: Identifier[102,109] name="strings"
    params: Identifier[110,115] name="value"
    body: BlockStatement[117,197]
      body: ReturnStatement[123,195]
        argument: ConditionalExpression[130,194]
          test: BinaryExpression[130,149] operator="==="
            left: Identifier[130,135] name="value"
            right: Literal[140,149] value="loading" raw="\"loading\""
          consequent: Literal[152,157] value="yes" raw="\"yes\""
          alternate: ConditionalExpression[160,194]
            test: BinaryExpression[160,177] operator="==="
              left: Identifier[160,165] name="value"
              right: Literal[170,177] value="error" raw="\"error\""
            consequent: Literal[180,184] value="no" raw="\"no\""
            alternate: Literal[187,194] value="other" raw="\"other\""
  body[2]: FunctionDeclaration[198,289]
    id: Identifier[207,214] name="unequal"
    params: Identifier[215,220] name="value"
    body: BlockStatement[222,289]
      body: ReturnStatement[228,287]
        argument: ConditionalExpression[235,286]
          test: BinaryExpression[235,254] operator="!=="
            left: Identifier[235,240] name="value"
            right: Literal[245,254] value="loading" raw="\"loading\""
          consequent: Literal[257,258] value=1 raw="1"
          alternate: ConditionalExpression[261,286]
            test: BinaryExpression[261,278] operator="!=="
              left: Identifier[261,266] name="value"
              right: Literal[271,278] value="error" raw="\"error\""
            consequent: Literal[281,282] value=2 raw="2"
            alternate: Literal[285,286] value=3 raw="3"
  body[3]: VariableDeclaration[290,453] kind="var"
    declarations: VariableDeclarator[294,452]
      id: Identifier[294,302] name="throwing"
      init: ObjectExpression[305,452]
        properties[0]: Property[311,377] kind="init"
          key: Identifier[311,318] name="valueOf"
          value: FunctionExpression[320,377]
            body: BlockStatement[332,377]
              body: ThrowStatement[334,375]
                argument: NewExpression[340,374]
                  callee: Identifier[344,349] name="Error"
                  arguments: Literal[350,373] value="unexpected conversion" raw="\"unexpected conversion\""
        properties[1]: Property[383,450] kind="init"
          key: Identifier[383,391] name="toString"
          value: FunctionExpression[393,450]
            body: BlockStatement[405,450]
              body: ThrowStatement[407,448]
                argument: NewExpression[413,447]
                  callee: Identifier[417,422] name="Error"
                  arguments: Literal[423,446] value="unexpected conversion" raw="\"unexpected conversion\""
  body[4]: VariableDeclaration[454,547] kind="var"
    declarations: VariableDeclarator[458,546]
      id: Identifier[458,464] name="values"
      init: ArrayExpression[467,546]
        elements[0]: Literal[468,477] value="loading" raw="\"loading\""
        elements[1]: Literal[479,486] value="error" raw="\"error\""
        elements[2]: Literal[488,495] value="other" raw="\"other\""
        elements[3]: Literal[497,501] raw="null"
        elements[4]: Identifier[503,512] name="undefined"
        elements[5]: Literal[514,515] value=0 raw="0"
        elements[6]: Literal[517,522] value=false raw="false"
        elements[7]: Identifier[524,532] name="throwing"
        elements[8]: CallExpression[534,545]
          callee: Identifier[534,540] name="Symbol"
          arguments: Literal[541,544] value="s" raw="\"s\""
  body[5]: ExpressionStatement[548,592]
    expression: CallExpression[548,591]
      callee: MemberExpression[548,559]
        object: Identifier[548,555] name="console"
        property: Identifier[556,559] name="log"
      arguments: CallExpression[560,590]
        callee: MemberExpression[560,585]
          object: CallExpression[560,580]
            callee: MemberExpression[560,570]
              object: Identifier[560,566] name="values"
              property: Identifier[567,570] name="map"
            arguments: Identifier[571,579] name="classify"
          property: Identifier[581,585] name="join"
        arguments: Literal[586,589] value="," raw="\",\""
  body[6]: ExpressionStatement[593,636]
    expression: CallExpression[593,635]
      callee: MemberExpression[593,604]
        object: Identifier[593,600] name="console"
        property: Identifier[601,604] name="log"
      arguments: CallExpression[605,634]
        callee: MemberExpression[605,629]
          object: CallExpression[605,624]
            callee: MemberExpression[605,615]
              object: Identifier[605,611] name="values"
              property: Identifier[612,615] name="map"
            arguments: Identifier[616,623] name="strings"
          property: Identifier[625,629] name="join"
        arguments: Literal[630,633] value="," raw="\",\""
  body[7]: ExpressionStatement[637,680]
    expression: CallExpression[637,679]
      callee: MemberExpression[637,648]
        object: Identifier[637,644] name="console"
        property: Identifier[645,648] name="log"
      arguments: CallExpression[649,678]
        callee: MemberExpression[649,673]
          object: CallExpression[649,668]
            callee: MemberExpression[649,659]
              object: Identifier[649,655] name="values"
              property: Identifier[656,659] name="map"
            arguments: Identifier[660,667] name="unequal"
          property: Identifier[669,673] name="join"
        arguments: Literal[674,677] value="," raw="\",\""
  body[8]: FunctionDeclaration[681,792]
    id: Identifier[690,699] name="callbacks"
    params: Identifier[700,705] name="value"
    body: BlockStatement[707,792]
      body: ReturnStatement[713,790]
        argument: ConditionalExpression[720,789]
          test: BinaryExpression[720,739] operator="==="
            left: Identifier[720,725] name="value"
            right: Literal[730,739] value="loading" raw="\"loading\""
          consequent: CallExpression[742,749]
            callee: Identifier[742,747] name="first"
          alternate: ConditionalExpression[752,789]
            test: BinaryExpression[752,769] operator="==="
              left: Identifier[752,757] name="value"
              right: Literal[762,769] value="error" raw="\"error\""
            consequent: CallExpression[772,780]
              callee: Identifier[772,778] name="second"
            alternate: CallExpression[783,789]
              callee: Identifier[783,787] name="last"
  body[9]: FunctionDeclaration[793,823]
    id: Identifier[802,807] name="first"
    body: BlockStatement[810,823]
      body: ReturnStatement[812,821]
        argument: Literal[819,820] value=1 raw="1"
  body[10]: FunctionDeclaration[824,855]
    id: Identifier[833,839] name="second"
    body: BlockStatement[842,855]
      body: ReturnStatement[844,853]
        argument: Literal[851,852] value=2 raw="2"
  body[11]: FunctionDeclaration[856,885]
    id: Identifier[865,869] name="last"
    body: BlockStatement[872,885]
      body: ReturnStatement[874,883]
        argument: Literal[881,882] value=3 raw="3"
  body[12]: ExpressionStatement[886,931]
    expression: CallExpression[886,930]
      callee: MemberExpression[886,897]
        object: Identifier[886,893] name="console"
        property: Identifier[894,897] name="log"
      arguments: CallExpression[898,929]
        callee: MemberExpression[898,924]
          object: CallExpression[898,919]
            callee: MemberExpression[898,908]
              object: Identifier[898,904] name="values"
              property: Identifier[905,908] name="map"
            arguments: Identifier[909,918] name="callbacks"
          property: Identifier[920,924] name="join"
        arguments: Literal[925,928] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
function classify(value) {
  return value === "loading" ? 1 : value === "error" ? 2 : 3;
}
function strings(value) {
  return value === "loading" ? "yes" : value === "error" ? "no" : "other";
}
function unequal(value) {
  return value !== "loading" ? 1 : value !== "error" ? 2 : 3;
}
var throwing = {
  valueOf: function () {
    throw new Error("unexpected conversion");
  },
  toString: function () {
    throw new Error("unexpected conversion");
  },
};
var values = [
  "loading",
  "error",
  "other",
  null,
  undefined,
  0,
  false,
  throwing,
  Symbol("s")
];
console.log(values.map(classify).join(","));
console.log(values.map(strings).join(","));
console.log(values.map(unequal).join(","));
function callbacks(value) {
  return value === "loading" ? first() : value === "error" ? second() : last();
}
function first() {
  return 1;
}
function second() {
  return 2;
}
function last() {
  return 3;
}
console.log(values.map(callbacks).join(","));
```

## prints {"mode":"minify"}: code

```
function classify(value){return value==="loading"?1:value==="error"?2:3}function strings(value){return value==="loading"?"yes":value==="error"?"no":"other"}function unequal(value){return value!=="loading"?1:value!=="error"?2:3}var throwing={valueOf:function(){throw new Error("unexpected conversion")},toString:function(){throw new Error("unexpected conversion")}};var values=["loading","error","other",null,undefined,0,false,throwing,Symbol("s")];console.log(values.map(classify).join(","));console.log(values.map(strings).join(","));console.log(values.map(unequal).join(","));function callbacks(value){return value==="loading"?first():value==="error"?second():last()}function first(){return 1}function second(){return 2}function last(){return 3}console.log(values.map(callbacks).join(","));
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"module":false,"sourceType":"script"}: code

```
function classify(value){return value===`loading`?1:value===`error`?2:3}function strings(value){return value===`loading`?`yes`:value===`error`?`no`:`other`}function unequal(value){return value===`loading`?value===`error`?3:2:1}var throwing={valueOf:function(){throw Error(`unexpected conversion`)},toString:function(){throw Error(`unexpected conversion`)}},values=[`loading`,`error`,`other`,null,void 0,0,!1,throwing,Symbol(`s`)];function callbacks(value){return value===`loading`?first():value===`error`?second():last()}function first(){return 1}function second(){return 2}function last(){return 3}console.log(values.map(classify).join(`,`)),console.log(values.map(strings).join(`,`)),console.log(values.map(unequal).join(`,`)),console.log(values.map(callbacks).join(`,`));
```

## prints {"mode":"minify","compress":{"comparisons":false},"mangle":false,"ecma":2015,"module":false,"sourceType":"script"}: code

```
function classify(value){return value===`loading`?1:value===`error`?2:3}function strings(value){return value===`loading`?`yes`:value===`error`?`no`:`other`}function unequal(value){return value===`loading`?value===`error`?3:2:1}var throwing={valueOf:function(){throw Error(`unexpected conversion`)},toString:function(){throw Error(`unexpected conversion`)}},values=[`loading`,`error`,`other`,null,void 0,0,!1,throwing,Symbol(`s`)];function callbacks(value){return value===`loading`?first():value===`error`?second():last()}function first(){return 1}function second(){return 2}function last(){return 3}console.log(values.map(classify).join(`,`)),console.log(values.map(strings).join(`,`)),console.log(values.map(unequal).join(`,`)),console.log(values.map(callbacks).join(`,`));
```

## prints {"mode":"copy"}: code

```
function classify(value) {
    return value === "loading" ? 1 : value === "error" ? 2 : 3;
}
function strings(value) {
    return value === "loading" ? "yes" : value === "error" ? "no" : "other";
}
function unequal(value) {
    return value !== "loading" ? 1 : value !== "error" ? 2 : 3;
}
var throwing = {
    valueOf: function () { throw new Error("unexpected conversion"); },
    toString: function () { throw new Error("unexpected conversion"); }
};
var values = ["loading", "error", "other", null, undefined, 0, false, throwing, Symbol("s")];
console.log(values.map(classify).join(","));
console.log(values.map(strings).join(","));
console.log(values.map(unequal).join(","));
function callbacks(value) {
    return value === "loading" ? first() : value === "error" ? second() : last();
}
function first() { return 1; }
function second() { return 2; }
function last() { return 3; }
console.log(values.map(callbacks).join(","));

```
