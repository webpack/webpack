## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] return[17,23] [[24,25] ,[25,26] `[27,28] template[28,28] ${[28,30] name[30,31] }[31,32] template[32,32] `[32,33] ,[33,34] string[35,38|36,37]="a" ][38,39] .[39,40] name[40,44] ([44,45] string[45,48|46,47]="-" )[48,49] +/-[50,51] [[52,53] `[53,54] template[54,54] ${[54,56] name[56,57] }[57,58] template[58,58] `[58,59] ,[59,60] num[61,62] ][62,63] .[63,64] name[64,68] ([68,69] )[69,70] +/-[71,72] [[73,74] `[74,75] template[75,75] ${[75,77] name[77,78] }[78,79] template[79,79] `[79,80] ,[80,81] name[82,83] +/-[84,85] string[86,89|87,88]="b" ][89,90] .[90,91] name[91,95] ([95,96] )[96,97] ;[97,98] }[99,100] function[101,109] name[110,111] ([111,112] name[112,113] )[113,114] {[115,116] return[118,124] [[125,126] `[126,127] template[127,127] ${[127,129] name[129,130] }[130,131] template[131,131] `[131,132] ,[132,133] name[134,140] ([140,141] name[141,142] )[142,143] ][143,144] .[144,145] name[145,149] ([149,150] string[150,152|151,151]="" )[152,153] +/-[154,155] [[156,157] `[157,158] template[158,159] `[159,160] ][160,161] .[161,162] name[162,166] ([166,167] )[167,168] +/-[169,170] [[171,172] `[172,173] template[173,173] ${[173,175] name[175,176] }[176,177] template[177,177] `[177,178] ,[178,179] +/-[180,181] `[181,182] template[182,182] ${[182,184] name[184,185] }[185,186] template[186,186] `[186,187] ][187,188] .[188,189] name[189,193] ([193,194] )[194,195] ;[195,196] }[197,198] name[199,206] .[206,207] name[207,210] ([210,211] name[211,212] ([212,213] num[213,214] )[214,215] ,[215,216] name[217,218] ([218,219] num[219,220] )[220,221] )[221,222] ;[222,223] end=224
```

## parses: tree

```
Program[0,224] sourceType="module"
  body[0]: FunctionDeclaration[0,100]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="x"
    body: BlockStatement[14,100]
      body: ReturnStatement[17,98]
        argument: BinaryExpression[24,97] operator="+"
          left: BinaryExpression[24,70] operator="+"
            left: CallExpression[24,49]
              callee: MemberExpression[24,44]
                object: ArrayExpression[24,39]
                  elements[0]: null
                  elements[1]: TemplateLiteral[27,33]
                    quasis[0]: TemplateElement[28,28] value={"raw":"","cooked":""}
                    quasis[1]: TemplateElement[32,32] value={"raw":"","cooked":""} tail
                    expressions: Identifier[30,31] name="x"
                  elements[2]: Literal[35,38] value="a" raw="\"a\""
                property: Identifier[40,44] name="join"
              arguments: Literal[45,48] value="-" raw="\"-\""
            right: CallExpression[52,70]
              callee: MemberExpression[52,68]
                object: ArrayExpression[52,63]
                  elements[0]: TemplateLiteral[53,59]
                    quasis[0]: TemplateElement[54,54] value={"raw":"","cooked":""}
                    quasis[1]: TemplateElement[58,58] value={"raw":"","cooked":""} tail
                    expressions: Identifier[56,57] name="x"
                  elements[1]: Literal[61,62] value=1 raw="1"
                property: Identifier[64,68] name="join"
          right: CallExpression[73,97]
            callee: MemberExpression[73,95]
              object: ArrayExpression[73,90]
                elements[0]: TemplateLiteral[74,80]
                  quasis[0]: TemplateElement[75,75] value={"raw":"","cooked":""}
                  quasis[1]: TemplateElement[79,79] value={"raw":"","cooked":""} tail
                  expressions: Identifier[77,78] name="x"
                elements[1]: BinaryExpression[82,89] operator="+"
                  left: Identifier[82,83] name="x"
                  right: Literal[86,89] value="b" raw="\"b\""
              property: Identifier[91,95] name="join"
  body[1]: FunctionDeclaration[101,198]
    id: Identifier[110,111] name="g"
    params: Identifier[112,113] name="x"
    body: BlockStatement[115,198]
      body: ReturnStatement[118,196]
        argument: BinaryExpression[125,195] operator="+"
          left: BinaryExpression[125,168] operator="+"
            left: CallExpression[125,153]
              callee: MemberExpression[125,149]
                object: ArrayExpression[125,144]
                  elements[0]: TemplateLiteral[126,132]
                    quasis[0]: TemplateElement[127,127] value={"raw":"","cooked":""}
                    quasis[1]: TemplateElement[131,131] value={"raw":"","cooked":""} tail
                    expressions: Identifier[129,130] name="x"
                  elements[1]: CallExpression[134,143]
                    callee: Identifier[134,140] name="String"
                    arguments: Identifier[141,142] name="x"
                property: Identifier[145,149] name="join"
              arguments: Literal[150,152] raw="\"\""
            right: CallExpression[156,168]
              callee: MemberExpression[156,166]
                object: ArrayExpression[156,161]
                  elements: TemplateLiteral[157,160]
                    quasis: TemplateElement[158,159] value={"raw":"a","cooked":"a"} tail
                property: Identifier[162,166] name="join"
          right: CallExpression[171,195]
            callee: MemberExpression[171,193]
              object: ArrayExpression[171,188]
                elements[0]: TemplateLiteral[172,178]
                  quasis[0]: TemplateElement[173,173] value={"raw":"","cooked":""}
                  quasis[1]: TemplateElement[177,177] value={"raw":"","cooked":""} tail
                  expressions: Identifier[175,176] name="x"
                elements[1]: UnaryExpression[180,187] prefix operator="-"
                  argument: TemplateLiteral[181,187]
                    quasis[0]: TemplateElement[182,182] value={"raw":"","cooked":""}
                    quasis[1]: TemplateElement[186,186] value={"raw":"","cooked":""} tail
                    expressions: Identifier[184,185] name="x"
              property: Identifier[189,193] name="join"
  body[2]: ExpressionStatement[199,223]
    expression: CallExpression[199,222]
      callee: MemberExpression[199,210]
        object: Identifier[199,206] name="console"
        property: Identifier[207,210] name="log"
      arguments[0]: CallExpression[211,215]
        callee: Identifier[211,212] name="f"
        arguments: Literal[213,214] value=1 raw="1"
      arguments[1]: CallExpression[217,221]
        callee: Identifier[217,218] name="g"
        arguments: Literal[219,220] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function f(x) {
  return [, `${x}`, "a"].join("-") + [`${x}`, 1].join() +
    [`${x}`, x + "b"].join();
}
function g(x) {
  return [`${x}`, String(x)].join("") + [`a`].join() + [`${x}`, -`${x}`].join();
}
console.log(f(1), g(2));
```

## prints {"mode":"minify"}: code

```
function f(x){return[,`${x}`,"a"].join("-")+[`${x}`,1].join()+[`${x}`,x+"b"].join()}function g(x){return[`${x}`,String(x)].join("")+[`a`].join()+[`${x}`,-`${x}`].join()}console.log(f(1),g(2));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(x){return`-${x}-a${x},1${x},${x+"b"}`}function g(x){return[`${x}`,String(x)].join("")+"a"+[`${x}`,-`${x}`].join()}console.log(f(1),g(2));
```

## prints {"mode":"copy"}: code

```
function f(x) {
	return [, `${x}`, "a"].join("-") + [`${x}`, 1].join() + [`${x}`, x + "b"].join();
}
function g(x) {
	return [`${x}`, String(x)].join("") + [`a`].join() + [`${x}`, -`${x}`].join();
}
console.log(f(1), g(2));

```
