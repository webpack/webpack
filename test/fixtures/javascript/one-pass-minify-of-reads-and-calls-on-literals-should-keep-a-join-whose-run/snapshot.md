## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] return[14,20] [[20,21] [[21,22] name[22,23] +/-[23,24] `[24,25] template[25,26] `[26,27] ,[27,28] `[28,29] template[29,35] `[35,36] ][36,37] .[37,38] name[38,42] ([42,43] `[43,44] template[44,44] `[44,45] )[45,46] ,[46,47] name[47,48] +/-[48,49] `[49,50] template[50,54] `[54,55] ][55,56] }[56,57] name[57,64] .[64,65] name[65,68] ([68,69] name[69,70] ([70,71] num[71,72] )[72,73] )[73,74] ;[74,75] end=75
```

## parses: tree

```
Program[0,75] sourceType="module"
  body[0]: FunctionDeclaration[0,57]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="x"
    body: BlockStatement[13,57]
      body: ReturnStatement[14,56]
        argument: ArrayExpression[20,56]
          elements[0]: CallExpression[21,46]
            callee: MemberExpression[21,42]
              object: ArrayExpression[21,37]
                elements[0]: BinaryExpression[22,27] operator="+"
                  left: Identifier[22,23] name="x"
                  right: TemplateLiteral[24,27]
                    quasis: TemplateElement[25,26] value={"raw":"$","cooked":"$"} tail
                elements[1]: TemplateLiteral[28,36]
                  quasis: TemplateElement[29,35] value={"raw":"{oops}","cooked":"{oops}"} tail
              property: Identifier[38,42] name="join"
            arguments: TemplateLiteral[43,45]
              quasis: TemplateElement[44,44] value={"raw":"","cooked":""} tail
          elements[1]: BinaryExpression[47,55] operator="+"
            left: Identifier[47,48] name="x"
            right: TemplateLiteral[49,55]
              quasis: TemplateElement[50,54] value={"raw":"a{b}","cooked":"a{b}"} tail
  body[1]: ExpressionStatement[57,75]
    expression: CallExpression[57,74]
      callee: MemberExpression[57,68]
        object: Identifier[57,64] name="console"
        property: Identifier[65,68] name="log"
      arguments: CallExpression[69,73]
        callee: Identifier[69,70] name="f"
        arguments: Literal[71,72] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(x) {
  return [[x + `$`, `{oops}`].join(``), x + `a{b}`];
}
console.log(f(1));
```

## prints {"mode":"minify"}: code

```
function f(x){return[[x+`$`,`{oops}`].join(``),x+`a{b}`]}console.log(f(1));
```

## prints {"mode":"minify","compress":{},"ecma":2015,"mangle":false}: code

```
function f(x){return[[x+`$`,`{oops}`].join(``),x+`a{b}`]}console.log(f(1));
```

## prints {"mode":"copy"}: code

```
function f(x){return[[x+`$`,`{oops}`].join(``),x+`a{b}`]}console.log(f(1));
```
