## tokenizes: tokens

```
comment[0,73|2,73|0,2]// comment[74,104|76,104|74,76]// name[105,112] .[112,113] name[113,116] ([116,117] {[117,118] name[119,123] :[123,124] string[125,130|126,129]="abc" }[131,132] .[132,133] name[133,137] .[137,138] name[138,143] ([143,144] num[144,145] )[145,146] ,[146,147] {[148,149] name[150,155] :[155,156] num[157,159] }[160,161] .[161,162] name[162,167] .[167,168] name[168,176] ([176,177] )[177,178] )[178,179] ;[179,180] name[181,188] .[188,189] name[189,192] ([192,193] {[193,194] name[195,199] :[199,200] string[201,204|202,203]="x" }[205,206] .[206,207] name[207,211] .[211,212] name[212,223] ([223,224] )[224,225] ,[225,226] {[227,228] name[229,230] :[230,231] num[232,233] ,[233,234] name[235,236] :[236,237] num[238,239] }[240,241] .[241,242] name[242,243] .[243,244] name[244,251] ([251,252] num[252,253] )[253,254] )[254,255] ;[255,256] comment[257,339|259,339|257,259]// var[340,343] name[344,347] =[348,349] [[350,351] ][351,352] ;[352,353] name[354,361] .[361,362] name[362,365] ([365,366] {[366,367] name[368,372] :[372,373] string[374,377|375,376]="x" ,[377,378] name[379,384] :[384,385] name[386,389] .[389,390] name[390,394] ([394,395] num[395,396] )[396,397] }[398,399] .[399,400] name[400,404] .[404,405] name[405,411] ([411,412] num[412,413] )[413,414] )[414,415] ;[415,416] name[417,424] .[424,425] name[425,428] ([428,429] {[429,430] name[431,434] name[435,439] ([439,440] )[440,441] {[442,443] return[444,450] string[451,454|452,453]="y" ;[454,455] }[456,457] }[458,459] .[459,460] name[460,464] .[464,465] name[465,476] ([476,477] )[477,478] )[478,479] ;[479,480] name[481,488] .[488,489] name[489,492] ([492,493] {[493,494] name[495,499] :[499,500] string[501,505|502,504]="ab" }[506,507] .[507,508] name[508,512] .[512,513] name[513,519] ([519,520] num[520,522] )[522,523] .[523,524] name[524,530] ,[530,531] name[532,535] )[535,536] ;[536,537] end=538
```

## parses: tree

```
Program[0,538] sourceType="module"
  body[0]: ExpressionStatement[105,180]
    expression: CallExpression[105,179]
      callee: MemberExpression[105,116]
        object: Identifier[105,112] name="console"
        property: Identifier[113,116] name="log"
      arguments[0]: CallExpression[117,146]
        callee: MemberExpression[117,143]
          object: MemberExpression[117,137]
            object: ObjectExpression[117,132]
              properties: Property[119,130] kind="init"
                key: Identifier[119,123] name="text"
                value: Literal[125,130] value="abc" raw="\"abc\""
            property: Identifier[133,137] name="text"
          property: Identifier[138,143] name="slice"
        arguments: Literal[144,145] value=1 raw="1"
      arguments[1]: CallExpression[148,178]
        callee: MemberExpression[148,176]
          object: MemberExpression[148,167]
            object: ObjectExpression[148,161]
              properties: Property[150,159] kind="init"
                key: Identifier[150,155] name="count"
                value: Literal[157,159] value=42 raw="42"
            property: Identifier[162,167] name="count"
          property: Identifier[168,176] name="toString"
  body[1]: ExpressionStatement[181,256]
    expression: CallExpression[181,255]
      callee: MemberExpression[181,192]
        object: Identifier[181,188] name="console"
        property: Identifier[189,192] name="log"
      arguments[0]: CallExpression[193,225]
        callee: MemberExpression[193,223]
          object: MemberExpression[193,211]
            object: ObjectExpression[193,206]
              properties: Property[195,204] kind="init"
                key: Identifier[195,199] name="text"
                value: Literal[201,204] value="x" raw="\"x\""
            property: Identifier[207,211] name="text"
          property: Identifier[212,223] name="toUpperCase"
      arguments[1]: CallExpression[227,254]
        callee: MemberExpression[227,251]
          object: MemberExpression[227,243]
            object: ObjectExpression[227,241]
              properties[0]: Property[229,233] kind="init"
                key: Identifier[229,230] name="a"
                value: Literal[232,233] value=1 raw="1"
              properties[1]: Property[235,239] kind="init"
                key: Identifier[235,236] name="a"
                value: Literal[238,239] value=2 raw="2"
            property: Identifier[242,243] name="a"
          property: Identifier[244,251] name="toFixed"
        arguments: Literal[252,253] value=1 raw="1"
  body[2]: VariableDeclaration[340,353] kind="var"
    declarations: VariableDeclarator[344,352]
      id: Identifier[344,347] name="log"
      init: ArrayExpression[350,352]
  body[3]: ExpressionStatement[354,416]
    expression: CallExpression[354,415]
      callee: MemberExpression[354,365]
        object: Identifier[354,361] name="console"
        property: Identifier[362,365] name="log"
      arguments: CallExpression[366,414]
        callee: MemberExpression[366,411]
          object: MemberExpression[366,404]
            object: ObjectExpression[366,399]
              properties[0]: Property[368,377] kind="init"
                key: Identifier[368,372] name="text"
                value: Literal[374,377] value="x" raw="\"x\""
              properties[1]: Property[379,397] kind="init"
                key: Identifier[379,384] name="other"
                value: CallExpression[386,397]
                  callee: MemberExpression[386,394]
                    object: Identifier[386,389] name="log"
                    property: Identifier[390,394] name="push"
                  arguments: Literal[395,396] value=1 raw="1"
            property: Identifier[400,404] name="text"
          property: Identifier[405,411] name="repeat"
        arguments: Literal[412,413] value=2 raw="2"
  body[4]: ExpressionStatement[417,480]
    expression: CallExpression[417,479]
      callee: MemberExpression[417,428]
        object: Identifier[417,424] name="console"
        property: Identifier[425,428] name="log"
      arguments: CallExpression[429,478]
        callee: MemberExpression[429,476]
          object: MemberExpression[429,464]
            object: ObjectExpression[429,459]
              properties: Property[431,457] kind="get"
                key: Identifier[435,439] name="text"
                value: FunctionExpression[439,457]
                  body: BlockStatement[442,457]
                    body: ReturnStatement[444,455]
                      argument: Literal[451,454] value="y" raw="\"y\""
            property: Identifier[460,464] name="text"
          property: Identifier[465,476] name="toUpperCase"
  body[5]: ExpressionStatement[481,537]
    expression: CallExpression[481,536]
      callee: MemberExpression[481,492]
        object: Identifier[481,488] name="console"
        property: Identifier[489,492] name="log"
      arguments[0]: MemberExpression[493,530]
        object: CallExpression[493,523]
          callee: MemberExpression[493,519]
            object: MemberExpression[493,512]
              object: ObjectExpression[493,507]
                properties: Property[495,505] kind="init"
                  key: Identifier[495,499] name="text"
                  value: Literal[501,505] value="ab" raw="\"ab\""
              property: Identifier[508,512] name="text"
            property: Identifier[513,519] name="repeat"
          arguments: Literal[520,522] value=50 raw="50"
        property: Identifier[524,530] name="length"
      arguments[1]: Identifier[532,535] name="log"
```

## prints {"mode":"beautify"}: code

```
console.log({ text: "abc" }.text.slice(1), { count: 42 }.count.toString());
console.log({ text: "x" }.text.toUpperCase(), { a: 1, a: 2 }.a.toFixed(1));
var log = [];
console.log({ text: "x", other: log.push(1) }.text.repeat(2));
console.log(
  {
    get text() {
      return "y";
    },
  }.text
    .toUpperCase()
);
console.log({ text: "ab" }.text.repeat(50).length, log);
```

## prints {"mode":"minify"}: code

```
console.log({text:"abc"}.text.slice(1),{count:42}.count.toString());console.log({text:"x"}.text.toUpperCase(),{a:1,a:2}.a.toFixed(1));var log=[];console.log({text:"x",other:log.push(1)}.text.repeat(2));console.log({get text(){return"y"}}.text.toUpperCase());console.log({text:"ab"}.text.repeat(50).length,log);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log("bc","42"),console.log("X","2.0");var log=[];console.log({text:"x",other:log.push(1)}.text.repeat(2)),console.log({get text(){return"y"}}.text.toUpperCase()),console.log("ab".repeat(50).length,log);
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":true}: code

```
console.log("bc","42"),console.log("X","2.0");var log=[];console.log({text:"x",other:log.push(1)}.text.repeat(2)),console.log({get text(){return"y"}}.text.toUpperCase()),console.log("ab".repeat(50).length,log);
```

## prints {"mode":"copy"}: code

```
// A built-in called on a literal read off an object literal folds, as it
// does on the literal itself.
console.log({ text: "abc" }.text.slice(1), { count: 42 }.count.toString());
console.log({ text: "x" }.text.toUpperCase(), { a: 1, a: 2 }.a.toFixed(1));
// A sibling that runs code, a getter, or an answer longer than the call keeps it.
var log = [];
console.log({ text: "x", other: log.push(1) }.text.repeat(2));
console.log({ get text() { return "y"; } }.text.toUpperCase());
console.log({ text: "ab" }.text.repeat(50).length, log);

```
