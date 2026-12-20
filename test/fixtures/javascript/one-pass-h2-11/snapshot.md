## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] return[17,23] [[24,25] [[25,26] `[26,27] template[27,27] ${[27,29] name[29,30] }[30,31] template[31,32] `[32,33] ,[33,34] string[35,45|36,44]="/script>" ][45,46] .[46,47] name[47,51] ([51,52] string[52,54|53,53]="" )[54,55] ,[55,56] [[57,58] `[58,59] template[59,59] ${[59,61] name[61,62] }[62,63] template[63,64] `[64,65] ,[65,66] string[67,72|68,71]="!--" ][72,73] .[73,74] name[74,78] ([78,79] string[79,81|80,80]="" )[81,82] ,[82,83] [[84,85] `[85,86] template[86,86] ${[86,88] name[88,89] }[89,90] template[90,91] `[91,92] ,[92,93] string[94,98|95,97]="->" ][98,99] .[99,100] name[100,104] ([104,105] string[105,107|106,106]="" )[107,108] ,[108,109] [[110,111] `[111,112] template[112,112] ${[112,114] name[114,115] }[115,116] template[116,116] `[116,117] ,[117,118] string[119,122|120,121]="b" ][122,123] .[123,124] name[124,128] ([128,129] string[129,132|130,131]="-" )[132,133] ][133,134] ;[134,135] }[136,137] name[138,145] .[145,146] name[146,149] ([149,150] name[150,151] ([151,152] num[152,153] )[153,154] )[154,155] ;[155,156] end=157
```

## parses: tree

```
Program[0,157] sourceType="module"
  body[0]: FunctionDeclaration[0,137]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[14,137]
      body: ReturnStatement[17,135]
        argument: ArrayExpression[24,134]
          elements[0]: CallExpression[25,55]
            callee: MemberExpression[25,51]
              object: ArrayExpression[25,46]
                elements[0]: TemplateLiteral[26,33]
                  quasis[0]: TemplateElement[27,27] value={"raw":"","cooked":""}
                  quasis[1]: TemplateElement[31,32] value={"raw":"<","cooked":"<"} tail
                  expressions: Identifier[29,30] name="a"
                elements[1]: Literal[35,45] value="/script>" raw="\"/script>\""
              property: Identifier[47,51] name="join"
            arguments: Literal[52,54] raw="\"\""
          elements[1]: CallExpression[57,82]
            callee: MemberExpression[57,78]
              object: ArrayExpression[57,73]
                elements[0]: TemplateLiteral[58,65]
                  quasis[0]: TemplateElement[59,59] value={"raw":"","cooked":""}
                  quasis[1]: TemplateElement[63,64] value={"raw":"<","cooked":"<"} tail
                  expressions: Identifier[61,62] name="a"
                elements[1]: Literal[67,72] value="!--" raw="\"!--\""
              property: Identifier[74,78] name="join"
            arguments: Literal[79,81] raw="\"\""
          elements[2]: CallExpression[84,108]
            callee: MemberExpression[84,104]
              object: ArrayExpression[84,99]
                elements[0]: TemplateLiteral[85,92]
                  quasis[0]: TemplateElement[86,86] value={"raw":"","cooked":""}
                  quasis[1]: TemplateElement[90,91] value={"raw":"-","cooked":"-"} tail
                  expressions: Identifier[88,89] name="a"
                elements[1]: Literal[94,98] value="->" raw="\"->\""
              property: Identifier[100,104] name="join"
            arguments: Literal[105,107] raw="\"\""
          elements[3]: CallExpression[110,133]
            callee: MemberExpression[110,128]
              object: ArrayExpression[110,123]
                elements[0]: TemplateLiteral[111,117]
                  quasis[0]: TemplateElement[112,112] value={"raw":"","cooked":""}
                  quasis[1]: TemplateElement[116,116] value={"raw":"","cooked":""} tail
                  expressions: Identifier[114,115] name="a"
                elements[1]: Literal[119,122] value="b" raw="\"b\""
              property: Identifier[124,128] name="join"
            arguments: Literal[129,132] value="-" raw="\"-\""
  body[1]: ExpressionStatement[138,156]
    expression: CallExpression[138,155]
      callee: MemberExpression[138,149]
        object: Identifier[138,145] name="console"
        property: Identifier[146,149] name="log"
      arguments: CallExpression[150,154]
        callee: Identifier[150,151] name="f"
        arguments: Literal[152,153] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  return [
    [`${a}<`, "/script>"].join(""),
    [`${a}<`, "!--"].join(""),
    [`${a}-`, "->"].join(""),
    [`${a}`, "b"].join("-")
  ];
}
console.log(f(1));
```

## prints {"mode":"minify"}: code

```
function f(a){return[[`${a}<`,"/script>"].join(""),[`${a}<`,"!--"].join(""),[`${a}-`,"->"].join(""),[`${a}`,"b"].join("-")]}console.log(f(1));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(a){return[[`${a}<`,"/script>"].join(""),[`${a}<`,"!--"].join(""),[`${a}-`,"->"].join(""),`${a}-b`]}console.log(f(1));
```

## prints {"mode":"copy"}: code

```
function f(a) {
	return [[`${a}<`, "/script>"].join(""), [`${a}<`, "!--"].join(""), [`${a}-`, "->"].join(""), [`${a}`, "b"].join("-")];
}
console.log(f(1));

```
