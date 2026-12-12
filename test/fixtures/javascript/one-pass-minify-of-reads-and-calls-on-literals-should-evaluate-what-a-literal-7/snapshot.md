## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] return[14,20] `[20,21] template[21,22] ${[22,24] name[24,25] }[25,26] template[26,28] ${[28,30] name[30,31] }[31,32] template[32,34] ${[34,36] name[36,37] }[37,38] template[38,39] ${[39,41] name[41,42] +/-[42,43] string[43,46|44,45]="b" }[46,47] template[47,47] `[47,48] }[48,49] function[49,57] name[58,59] ([59,60] name[60,61] )[61,62] {[62,63] return[63,69] [[69,70] `[70,71] template[71,71] ${[71,73] name[73,74] }[74,75] template[75,75] `[75,76] ,[76,77] name[77,83] ([83,84] name[84,85] )[85,86] ][86,87] .[87,88] name[88,92] ([92,93] string[93,95|94,94]="" )[95,96] +/-[96,97] string[97,100|98,99]="a" +/-[100,101] [[101,102] `[102,103] template[103,103] ${[103,105] name[105,106] }[106,107] template[107,107] `[107,108] ,[108,109] +/-[109,110] `[110,111] template[111,111] ${[111,113] name[113,114] }[114,115] template[115,115] `[115,116] ][116,117] .[117,118] name[118,122] ([122,123] )[123,124] }[124,125] name[125,132] .[132,133] name[133,136] ([136,137] name[137,138] ([138,139] num[139,140] )[140,141] ,[141,142] name[142,143] ([143,144] num[144,145] )[145,146] )[146,147] ;[147,148] end=148
```

## parses: tree

```
Program[0,148] sourceType="module"
  body[0]: FunctionDeclaration[0,49]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="x"
    body: BlockStatement[13,49]
      body: ReturnStatement[14,48]
        argument: TemplateLiteral[20,48]
          quasis[0]: TemplateElement[21,22] value={"raw":"-","cooked":"-"}
          quasis[1]: TemplateElement[26,28] value={"raw":"-a","cooked":"-a"}
          quasis[2]: TemplateElement[32,34] value={"raw":",1","cooked":",1"}
          quasis[3]: TemplateElement[38,39] value={"raw":",","cooked":","}
          quasis[4]: TemplateElement[47,47] value={"raw":"","cooked":""} tail
          expressions[0]: Identifier[24,25] name="x"
          expressions[1]: Identifier[30,31] name="x"
          expressions[2]: Identifier[36,37] name="x"
          expressions[3]: BinaryExpression[41,46] operator="+"
            left: Identifier[41,42] name="x"
            right: Literal[43,46] value="b" raw="\"b\""
  body[1]: FunctionDeclaration[49,125]
    id: Identifier[58,59] name="g"
    params: Identifier[60,61] name="x"
    body: BlockStatement[62,125]
      body: ReturnStatement[63,124]
        argument: BinaryExpression[69,124] operator="+"
          left: BinaryExpression[69,100] operator="+"
            left: CallExpression[69,96]
              callee: MemberExpression[69,92]
                object: ArrayExpression[69,87]
                  elements[0]: TemplateLiteral[70,76]
                    quasis[0]: TemplateElement[71,71] value={"raw":"","cooked":""}
                    quasis[1]: TemplateElement[75,75] value={"raw":"","cooked":""} tail
                    expressions: Identifier[73,74] name="x"
                  elements[1]: CallExpression[77,86]
                    callee: Identifier[77,83] name="String"
                    arguments: Identifier[84,85] name="x"
                property: Identifier[88,92] name="join"
              arguments: Literal[93,95] raw="\"\""
            right: Literal[97,100] value="a" raw="\"a\""
          right: CallExpression[101,124]
            callee: MemberExpression[101,122]
              object: ArrayExpression[101,117]
                elements[0]: TemplateLiteral[102,108]
                  quasis[0]: TemplateElement[103,103] value={"raw":"","cooked":""}
                  quasis[1]: TemplateElement[107,107] value={"raw":"","cooked":""} tail
                  expressions: Identifier[105,106] name="x"
                elements[1]: UnaryExpression[109,116] prefix operator="-"
                  argument: TemplateLiteral[110,116]
                    quasis[0]: TemplateElement[111,111] value={"raw":"","cooked":""}
                    quasis[1]: TemplateElement[115,115] value={"raw":"","cooked":""} tail
                    expressions: Identifier[113,114] name="x"
              property: Identifier[118,122] name="join"
  body[2]: ExpressionStatement[125,148]
    expression: CallExpression[125,147]
      callee: MemberExpression[125,136]
        object: Identifier[125,132] name="console"
        property: Identifier[133,136] name="log"
      arguments[0]: CallExpression[137,141]
        callee: Identifier[137,138] name="f"
        arguments: Literal[139,140] value=1 raw="1"
      arguments[1]: CallExpression[142,146]
        callee: Identifier[142,143] name="g"
        arguments: Literal[144,145] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function f(x) {
  return `-${x}-a${x},1${x},${x + "b"}`;
}
function g(x) {
  return [`${x}`, String(x)].join("") + "a" + [`${x}`, -`${x}`].join();
}
console.log(f(1), g(2));
```

## prints {"mode":"minify"}: code

```
function f(x){return`-${x}-a${x},1${x},${x+"b"}`}function g(x){return[`${x}`,String(x)].join("")+"a"+[`${x}`,-`${x}`].join()}console.log(f(1),g(2));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(x){return`-${x}-a${x},1${x},${x+"b"}`}function g(x){return[`${x}`,String(x)].join("")+"a"+[`${x}`,-`${x}`].join()}console.log(f(1),g(2));
```

## prints {"mode":"copy"}: code

```
function f(x){return`-${x}-a${x},1${x},${x+"b"}`}function g(x){return[`${x}`,String(x)].join("")+"a"+[`${x}`,-`${x}`].join()}console.log(f(1),g(2));
```
