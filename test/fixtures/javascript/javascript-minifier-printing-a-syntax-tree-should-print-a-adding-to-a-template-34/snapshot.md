## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] return[18,24] [[24,25] name[25,26] `[26,27] template[27,28] ${[28,30] `[30,31] template[31,32] ${[32,34] name[34,35] }[35,36] template[36,36] `[36,37] }[37,38] template[38,39] `[39,40] ][40,41] }[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: FunctionDeclaration[0,42]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[13,14] name="y"
    params[2]: Identifier[15,16] name="g"
    body: BlockStatement[17,42]
      body: ReturnStatement[18,41]
        argument: ArrayExpression[24,41]
          elements: TaggedTemplateExpression[25,40]
            tag: Identifier[25,26] name="g"
            quasi: TemplateLiteral[26,40]
              quasis[0]: TemplateElement[27,28] value={"raw":"a","cooked":"a"}
              quasis[1]: TemplateElement[38,39] value={"raw":"c","cooked":"c"} tail
              expressions: TemplateLiteral[30,37]
                quasis[0]: TemplateElement[31,32] value={"raw":"b","cooked":"b"}
                quasis[1]: TemplateElement[36,36] value={"raw":"","cooked":""} tail
                expressions: Identifier[34,35] name="x"
```

## prints {"mode":"beautify"}: code

```
function f(x, y, g) {
  return [g`a${`b${x}`}c`];
}
```

## prints {"mode":"minify"}: code

```
function f(x,y,g){return[g`a${`b${x}`}c`]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(x,y,g){return[g`a${`b${x}`}c`]}
```

## prints {"mode":"copy"}: code

```
function f(x,y,g){return[g`a${`b${x}`}c`]}
```
