## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] return[18,24] [[24,25] string[25,29|26,28]="a$" +/-[29,30] `[30,31] template[31,32] ${[32,34] name[34,35] }[35,36] template[36,37] `[37,38] ][38,39] }[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: FunctionDeclaration[0,40]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[13,14] name="y"
    params[2]: Identifier[15,16] name="g"
    body: BlockStatement[17,40]
      body: ReturnStatement[18,39]
        argument: ArrayExpression[24,39]
          elements: BinaryExpression[25,38] operator="+"
            left: Literal[25,29] value="a$" raw="'a$'"
            right: TemplateLiteral[30,38]
              quasis[0]: TemplateElement[31,32] value={"raw":"{","cooked":"{"}
              quasis[1]: TemplateElement[36,37] value={"raw":"}","cooked":"}"} tail
              expressions: Identifier[34,35] name="x"
```

## prints {"mode":"beautify"}: code

```
function f(x, y, g) {
  return ["a$" + `{${x}}`];
}
```

## prints {"mode":"minify"}: code

```
function f(x,y,g){return["a$"+`{${x}}`]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(x,y,g){return[`a\${${x}}`]}
```

## prints {"mode":"copy"}: code

```
function f(x,y,g){return['a$'+`{${x}}`]}
```
