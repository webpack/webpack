## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] return[14,20] [[20,21] [[21,22] `[22,23] template[23,23] ${[23,25] name[25,26] }[26,27] template[27,28] `[28,29] ,[29,30] string[30,40|31,39]="/script>" ][40,41] .[41,42] name[42,46] ([46,47] string[47,49|48,48]="" )[49,50] ,[50,51] [[51,52] `[52,53] template[53,53] ${[53,55] name[55,56] }[56,57] template[57,58] `[58,59] ,[59,60] string[60,65|61,64]="!--" ][65,66] .[66,67] name[67,71] ([71,72] string[72,74|73,73]="" )[74,75] ,[75,76] [[76,77] `[77,78] template[78,78] ${[78,80] name[80,81] }[81,82] template[82,83] `[83,84] ,[84,85] string[85,89|86,88]="->" ][89,90] .[90,91] name[91,95] ([95,96] string[96,98|97,97]="" )[98,99] ,[99,100] `[100,101] template[101,101] ${[101,103] name[103,104] }[104,105] template[105,107] `[107,108] ][108,109] }[109,110] name[110,117] .[117,118] name[118,121] ([121,122] name[122,123] ([123,124] num[124,125] )[125,126] )[126,127] ;[127,128] end=128
```

## parses: tree

```
Program[0,128] sourceType="module"
  body[0]: FunctionDeclaration[0,110]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,110]
      body: ReturnStatement[14,109]
        argument: ArrayExpression[20,109]
          elements[0]: CallExpression[21,50]
            callee: MemberExpression[21,46]
              object: ArrayExpression[21,41]
                elements[0]: TemplateLiteral[22,29]
                  quasis[0]: TemplateElement[23,23] value={"raw":"","cooked":""}
                  quasis[1]: TemplateElement[27,28] value={"raw":"<","cooked":"<"} tail
                  expressions: Identifier[25,26] name="a"
                elements[1]: Literal[30,40] value="/script>" raw="\"/script>\""
              property: Identifier[42,46] name="join"
            arguments: Literal[47,49] raw="\"\""
          elements[1]: CallExpression[51,75]
            callee: MemberExpression[51,71]
              object: ArrayExpression[51,66]
                elements[0]: TemplateLiteral[52,59]
                  quasis[0]: TemplateElement[53,53] value={"raw":"","cooked":""}
                  quasis[1]: TemplateElement[57,58] value={"raw":"<","cooked":"<"} tail
                  expressions: Identifier[55,56] name="a"
                elements[1]: Literal[60,65] value="!--" raw="\"!--\""
              property: Identifier[67,71] name="join"
            arguments: Literal[72,74] raw="\"\""
          elements[2]: CallExpression[76,99]
            callee: MemberExpression[76,95]
              object: ArrayExpression[76,90]
                elements[0]: TemplateLiteral[77,84]
                  quasis[0]: TemplateElement[78,78] value={"raw":"","cooked":""}
                  quasis[1]: TemplateElement[82,83] value={"raw":"-","cooked":"-"} tail
                  expressions: Identifier[80,81] name="a"
                elements[1]: Literal[85,89] value="->" raw="\"->\""
              property: Identifier[91,95] name="join"
            arguments: Literal[96,98] raw="\"\""
          elements[3]: TemplateLiteral[100,108]
            quasis[0]: TemplateElement[101,101] value={"raw":"","cooked":""}
            quasis[1]: TemplateElement[105,107] value={"raw":"-b","cooked":"-b"} tail
            expressions: Identifier[103,104] name="a"
  body[1]: ExpressionStatement[110,128]
    expression: CallExpression[110,127]
      callee: MemberExpression[110,121]
        object: Identifier[110,117] name="console"
        property: Identifier[118,121] name="log"
      arguments: CallExpression[122,126]
        callee: Identifier[122,123] name="f"
        arguments: Literal[124,125] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  return [
    [`${a}<`, "/script>"].join(""),
    [`${a}<`, "!--"].join(""),
    [`${a}-`, "->"].join(""),
    `${a}-b`
  ];
}
console.log(f(1));
```

## prints {"mode":"minify"}: code

```
function f(a){return[[`${a}<`,"/script>"].join(""),[`${a}<`,"!--"].join(""),[`${a}-`,"->"].join(""),`${a}-b`]}console.log(f(1));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(a){return[[`${a}<`,"/script>"].join(""),[`${a}<`,"!--"].join(""),[`${a}-`,"->"].join(""),`${a}-b`]}console.log(f(1));
```

## prints {"mode":"copy"}: code

```
function f(a){return[[`${a}<`,"/script>"].join(""),[`${a}<`,"!--"].join(""),[`${a}-`,"->"].join(""),`${a}-b`]}console.log(f(1));
```
