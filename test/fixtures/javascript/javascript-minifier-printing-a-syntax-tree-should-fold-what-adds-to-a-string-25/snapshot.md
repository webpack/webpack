## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] [[22,23] `[23,24] template[24,24] ${[24,26] name[26,27] }[27,28] template[28,28] `[28,29] +/-[29,30] [[30,31] ][31,32] ][32,33] }[33,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: FunctionDeclaration[0,34]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="b"
    params[1]: Identifier[13,14] name="c"
    body: BlockStatement[15,34]
      body: ReturnStatement[16,33]
        argument: ArrayExpression[22,33]
          elements: BinaryExpression[23,32] operator="+"
            left: TemplateLiteral[23,29]
              quasis[0]: TemplateElement[24,24] value={"raw":"","cooked":""}
              quasis[1]: TemplateElement[28,28] value={"raw":"","cooked":""} tail
              expressions: Identifier[26,27] name="b"
            right: ArrayExpression[30,32]
```

## prints {"mode":"beautify"}: code

```
function f(b, c) {
  return [`${b}` + []];
}
```

## prints {"mode":"minify"}: code

```
function f(b,c){return[`${b}`+[]]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(b,c){return[`${b}`]}
```

## prints {"mode":"copy"}: code

```
function f(b,c){return[`${b}`+[]]}
```
