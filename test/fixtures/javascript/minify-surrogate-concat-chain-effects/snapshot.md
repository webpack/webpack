## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] [[13,14] ][14,15] ;[15,16] var[17,20] name[21,22] =[23,24] {[25,26] name[27,35] :[35,36] function[37,45] ([45,46] )[46,47] {[48,49] name[50,56] .[56,57] name[57,61] ([61,62] string[62,65|63,64]="a" )[65,66] ;[66,67] return[68,74] string[75,78|76,77]="A" ;[78,79] }[80,81] }[82,83] ;[83,84] var[85,88] name[89,90] =[91,92] {[93,94] name[95,103] :[103,104] function[105,113] ([113,114] )[114,115] {[116,117] name[118,124] .[124,125] name[125,129] ([129,130] string[130,133|131,132]="b" )[133,134] ;[134,135] return[136,142] string[143,146|144,145]="B" ;[146,147] }[148,149] }[150,151] ;[151,152] function[153,161] name[162,163] ([163,164] )[164,165] {[166,167] name[168,174] .[174,175] name[175,179] ([179,180] string[180,183|181,182]="c" )[183,184] ;[184,185] return[186,192] {[193,194] name[195,203] :[203,204] function[205,213] ([213,214] )[214,215] {[216,217] name[218,224] .[224,225] name[225,229] ([229,230] string[230,238|231,237]="result" )[238,239] ;[239,240] return[241,247] string[248,251|249,250]="C" ;[251,252] }[253,254] }[255,256] ;[256,257] }[258,259] name[260,267] .[267,268] name[268,271] ([271,272] string[272,280|273,279]="\ud800" .[280,281] name[281,287] ([287,288] name[288,289] )[289,290] .[290,291] name[291,297] ([297,298] name[298,299] ,[299,300] name[301,302] ([302,303] )[303,304] )[304,305] .[305,306] name[306,312] ,[312,313] name[314,320] .[320,321] name[321,325] ([325,326] string[326,329|327,328]="," )[329,330] )[330,331] ;[331,332] name[333,339] .[339,340] name[340,346] =[347,348] num[349,350] ;[350,351] name[352,359] .[359,360] name[360,363] ([363,364] string[364,372|365,371]="\udc00" .[372,373] name[373,379] ([379,380] name[380,381] )[381,382] .[382,383] name[383,389] ([389,390] name[390,391] ,[391,392] name[393,394] ([394,395] )[395,396] )[396,397] .[397,398] name[398,404] ,[404,405] name[406,412] .[412,413] name[413,417] ([417,418] string[418,421|419,420]="," )[421,422] )[422,423] ;[423,424] name[425,431] .[431,432] name[432,438] =[439,440] num[441,442] ;[442,443] name[444,451] .[451,452] name[452,455] ([455,456] string[456,470|457,469]="𐀀" .[470,471] name[471,477] ([477,478] name[478,479] )[479,480] .[480,481] name[481,487] ([487,488] name[488,489] ,[489,490] name[491,492] ([492,493] )[493,494] )[494,495] .[495,496] name[496,502] ,[502,503] name[504,510] .[510,511] name[511,515] ([515,516] string[516,519|517,518]="," )[519,520] )[520,521] ;[521,522] end=523
```

## parses: tree

```
Program[0,523] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="var"
    declarations: VariableDeclarator[4,15]
      id: Identifier[4,10] name="events"
      init: ArrayExpression[13,15]
  body[1]: VariableDeclaration[17,84] kind="var"
    declarations: VariableDeclarator[21,83]
      id: Identifier[21,22] name="a"
      init: ObjectExpression[25,83]
        properties: Property[27,81] kind="init"
          key: Identifier[27,35] name="toString"
          value: FunctionExpression[37,81]
            body: BlockStatement[48,81]
              body[0]: ExpressionStatement[50,67]
                expression: CallExpression[50,66]
                  callee: MemberExpression[50,61]
                    object: Identifier[50,56] name="events"
                    property: Identifier[57,61] name="push"
                  arguments: Literal[62,65] value="a" raw="'a'"
              body[1]: ReturnStatement[68,79]
                argument: Literal[75,78] value="A" raw="'A'"
  body[2]: VariableDeclaration[85,152] kind="var"
    declarations: VariableDeclarator[89,151]
      id: Identifier[89,90] name="b"
      init: ObjectExpression[93,151]
        properties: Property[95,149] kind="init"
          key: Identifier[95,103] name="toString"
          value: FunctionExpression[105,149]
            body: BlockStatement[116,149]
              body[0]: ExpressionStatement[118,135]
                expression: CallExpression[118,134]
                  callee: MemberExpression[118,129]
                    object: Identifier[118,124] name="events"
                    property: Identifier[125,129] name="push"
                  arguments: Literal[130,133] value="b" raw="'b'"
              body[1]: ReturnStatement[136,147]
                argument: Literal[143,146] value="B" raw="'B'"
  body[3]: FunctionDeclaration[153,259]
    id: Identifier[162,163] name="c"
    body: BlockStatement[166,259]
      body[0]: ExpressionStatement[168,185]
        expression: CallExpression[168,184]
          callee: MemberExpression[168,179]
            object: Identifier[168,174] name="events"
            property: Identifier[175,179] name="push"
          arguments: Literal[180,183] value="c" raw="'c'"
      body[1]: ReturnStatement[186,257]
        argument: ObjectExpression[193,256]
          properties: Property[195,254] kind="init"
            key: Identifier[195,203] name="toString"
            value: FunctionExpression[205,254]
              body: BlockStatement[216,254]
                body[0]: ExpressionStatement[218,240]
                  expression: CallExpression[218,239]
                    callee: MemberExpression[218,229]
                      object: Identifier[218,224] name="events"
                      property: Identifier[225,229] name="push"
                    arguments: Literal[230,238] value="result" raw="'result'"
                body[1]: ReturnStatement[241,252]
                  argument: Literal[248,251] value="C" raw="'C'"
  body[4]: ExpressionStatement[260,332]
    expression: CallExpression[260,331]
      callee: MemberExpression[260,271]
        object: Identifier[260,267] name="console"
        property: Identifier[268,271] name="log"
      arguments[0]: MemberExpression[272,312]
        object: CallExpression[272,305]
          callee: MemberExpression[272,297]
            object: CallExpression[272,290]
              callee: MemberExpression[272,287]
                object: Literal[272,280] value="\ud800" raw="\"\\uD800\""
                property: Identifier[281,287] name="concat"
              arguments: Identifier[288,289] name="a"
            property: Identifier[291,297] name="concat"
          arguments[0]: Identifier[298,299] name="b"
          arguments[1]: CallExpression[301,304]
            callee: Identifier[301,302] name="c"
        property: Identifier[306,312] name="length"
      arguments[1]: CallExpression[314,330]
        callee: MemberExpression[314,325]
          object: Identifier[314,320] name="events"
          property: Identifier[321,325] name="join"
        arguments: Literal[326,329] value="," raw="','"
  body[5]: ExpressionStatement[333,351]
    expression: AssignmentExpression[333,350] operator="="
      left: MemberExpression[333,346]
        object: Identifier[333,339] name="events"
        property: Identifier[340,346] name="length"
      right: Literal[349,350] value=0 raw="0"
  body[6]: ExpressionStatement[352,424]
    expression: CallExpression[352,423]
      callee: MemberExpression[352,363]
        object: Identifier[352,359] name="console"
        property: Identifier[360,363] name="log"
      arguments[0]: MemberExpression[364,404]
        object: CallExpression[364,397]
          callee: MemberExpression[364,389]
            object: CallExpression[364,382]
              callee: MemberExpression[364,379]
                object: Literal[364,372] value="\udc00" raw="\"\\uDC00\""
                property: Identifier[373,379] name="concat"
              arguments: Identifier[380,381] name="a"
            property: Identifier[383,389] name="concat"
          arguments[0]: Identifier[390,391] name="b"
          arguments[1]: CallExpression[393,396]
            callee: Identifier[393,394] name="c"
        property: Identifier[398,404] name="length"
      arguments[1]: CallExpression[406,422]
        callee: MemberExpression[406,417]
          object: Identifier[406,412] name="events"
          property: Identifier[413,417] name="join"
        arguments: Literal[418,421] value="," raw="','"
  body[7]: ExpressionStatement[425,443]
    expression: AssignmentExpression[425,442] operator="="
      left: MemberExpression[425,438]
        object: Identifier[425,431] name="events"
        property: Identifier[432,438] name="length"
      right: Literal[441,442] value=0 raw="0"
  body[8]: ExpressionStatement[444,522]
    expression: CallExpression[444,521]
      callee: MemberExpression[444,455]
        object: Identifier[444,451] name="console"
        property: Identifier[452,455] name="log"
      arguments[0]: MemberExpression[456,502]
        object: CallExpression[456,495]
          callee: MemberExpression[456,487]
            object: CallExpression[456,480]
              callee: MemberExpression[456,477]
                object: Literal[456,470] value="𐀀" raw="\"\\uD800\\uDC00\""
                property: Identifier[471,477] name="concat"
              arguments: Identifier[478,479] name="a"
            property: Identifier[481,487] name="concat"
          arguments[0]: Identifier[488,489] name="b"
          arguments[1]: CallExpression[491,494]
            callee: Identifier[491,492] name="c"
        property: Identifier[496,502] name="length"
      arguments[1]: CallExpression[504,520]
        callee: MemberExpression[504,515]
          object: Identifier[504,510] name="events"
          property: Identifier[511,515] name="join"
        arguments: Literal[516,519] value="," raw="','"
```

## prints {"mode":"beautify"}: code

```
var events = [];
var a = {
  toString: function () {
    events.push("a");
    return "A";
  },
};
var b = {
  toString: function () {
    events.push("b");
    return "B";
  },
};
function c() {
  events.push("c");
  return {
    toString: function () {
      events.push("result");
      return "C";
    },
  };
}
console.log("\ud800".concat(a).concat(b, c()).length, events.join(","));
events.length = 0;
console.log("\udc00".concat(a).concat(b, c()).length, events.join(","));
events.length = 0;
console.log("𐀀".concat(a).concat(b, c()).length, events.join(","));
```

## prints {"mode":"minify"}: code

```
var events=[];var a={toString:function(){events.push("a");return"A"}};var b={toString:function(){events.push("b");return"B"}};function c(){events.push("c");return{toString:function(){events.push("result");return"C"}}}console.log("\ud800".concat(a).concat(b,c()).length,events.join(","));events.length=0;console.log("\udc00".concat(a).concat(b,c()).length,events.join(","));events.length=0;console.log("𐀀".concat(a).concat(b,c()).length,events.join(","));
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":false,"module":false,"ecma":2020,"mode":"minify"}: code

```
var events=[],a={toString:function(){return events.push(`a`),`A`}},b={toString:function(){return events.push(`b`),`B`}};function c(){return events.push(`c`),{toString:function(){return events.push(`result`),`C`}}}console.log(`\ud800`.concat(a).concat(b,c()).length,events.join(`,`)),events.length=0,console.log(`\udc00`.concat(a).concat(b,c()).length,events.join(`,`)),events.length=0,console.log(`𐀀`.concat(a).concat(b,c()).length,events.join(`,`));
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020,"mode":"minify"}: code

```
var events=[],a={toString:function(){return events.push(`a`),`A`}},b={toString:function(){return events.push(`b`),`B`}};function c(){return events.push(`c`),{toString:function(){return events.push(`result`),`C`}}}console.log(`\ud800`.concat(a).concat(b,c()).length,events.join(`,`)),events.length=0,console.log(`\udc00`.concat(a).concat(b,c()).length,events.join(`,`)),events.length=0,console.log(`𐀀`.concat(a).concat(b,c()).length,events.join(`,`));
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":false,"module":false,"ecma":2020,"mode":"minify","format":{"templateLiteral":false}}: code

```
var events=[],a={toString:function(){return events.push("a"),"A"}},b={toString:function(){return events.push("b"),"B"}};function c(){return events.push("c"),{toString:function(){return events.push("result"),"C"}}}console.log("\ud800".concat(a).concat(b,c()).length,events.join(",")),events.length=0,console.log("\udc00".concat(a).concat(b,c()).length,events.join(",")),events.length=0,console.log("𐀀".concat(a).concat(b,c()).length,events.join(","));
```

## prints {"mode":"minify","compress":{"ecma":2020},"mangle":false,"ecma":2020}: code

```
var events=[],a={toString:function(){return events.push(`a`),`A`}},b={toString:function(){return events.push(`b`),`B`}};function c(){return events.push(`c`),{toString:function(){return events.push(`result`),`C`}}}console.log(`\ud800`.concat(a).concat(b,c()).length,events.join(`,`)),events.length=0,console.log(`\udc00`.concat(a).concat(b,c()).length,events.join(`,`)),events.length=0,console.log(`𐀀`.concat(a).concat(b,c()).length,events.join(`,`));
```

## prints {"mode":"minify","compress":{"ecma":2020},"mangle":true,"ecma":2020}: code

```
var events=[],a={toString:function(){return events.push(`a`),`A`}},b={toString:function(){return events.push(`b`),`B`}};function c(){return events.push(`c`),{toString:function(){return events.push(`result`),`C`}}}console.log(`\ud800`.concat(a).concat(b,c()).length,events.join(`,`)),events.length=0,console.log(`\udc00`.concat(a).concat(b,c()).length,events.join(`,`)),events.length=0,console.log(`𐀀`.concat(a).concat(b,c()).length,events.join(`,`));
```

## prints {"mode":"copy"}: code

```
var events = [];
var a = { toString: function() { events.push('a'); return 'A'; } };
var b = { toString: function() { events.push('b'); return 'B'; } };
function c() { events.push('c'); return { toString: function() { events.push('result'); return 'C'; } }; }
console.log("\uD800".concat(a).concat(b, c()).length, events.join(','));
events.length = 0;
console.log("\uDC00".concat(a).concat(b, c()).length, events.join(','));
events.length = 0;
console.log("\uD800\uDC00".concat(a).concat(b, c()).length, events.join(','));

```
