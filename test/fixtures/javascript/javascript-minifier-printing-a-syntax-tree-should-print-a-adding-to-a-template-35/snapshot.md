## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] return[18,24] [[24,25] `[25,26] template[26,27] ${[27,29] comment[29,37|31,35|29,31]/* `[37,38] template[38,39] ${[39,41] name[41,42] }[42,43] template[43,43] `[43,44] }[44,45] template[45,46] `[46,47] ][47,48] }[48,49] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body: FunctionDeclaration[0,49]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[13,14] name="y"
    params[2]: Identifier[15,16] name="g"
    body: BlockStatement[17,49]
      body: ReturnStatement[18,48]
        argument: ArrayExpression[24,48]
          elements: TemplateLiteral[25,47]
            quasis[0]: TemplateElement[26,27] value={"raw":"a","cooked":"a"}
            quasis[1]: TemplateElement[45,46] value={"raw":"c","cooked":"c"} tail
            expressions: TemplateLiteral[37,44]
              quasis[0]: TemplateElement[38,39] value={"raw":"b","cooked":"b"}
              quasis[1]: TemplateElement[43,43] value={"raw":"","cooked":""} tail
              expressions: Identifier[41,42] name="x"
```

## prints {"mode":"beautify"}: code

```
function f(x, y, g) {
  return [`a${`b${x}`}c`];
}
```

## prints {"mode":"minify"}: code

```
function f(x,y,g){return[`a${`b${x}`}c`]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(x,y,g){return[`a${/*! c */`b${x}`}c`]}
```

## prints {"mode":"copy"}: code

```
function f(x,y,g){return[`a${/*! c */`b${x}`}c`]}
```
