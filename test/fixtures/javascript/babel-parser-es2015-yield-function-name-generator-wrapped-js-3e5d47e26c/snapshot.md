## tokenizes: tokens

```
function[0,8] *[8,9] name[10,14] ([14,15] )[15,16] {[17,18] ([23,24] {[24,25] *[25,26] name[26,31] ([31,32] )[32,33] {[34,35] }[35,36] }[36,37] )[37,38] }[39,40] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: FunctionDeclaration[0,40] generator
    id: Identifier[10,14] name="wrap"
    body: BlockStatement[17,40]
      body: ExpressionStatement[23,38]
        expression: ObjectExpression[24,37]
          properties: Property[25,36] method kind="init"
            key: Identifier[26,31] name="yield"
            value: FunctionExpression[31,36] generator
              body: BlockStatement[34,36]
```

## prints {"mode":"beautify"}: code

```
function* wrap() {
  ({ * yield() {} });
}
```

## prints {"mode":"minify"}: code

```
function*wrap(){({*yield(){}})}
```

## prints {"mode":"copy"}: code

```
function* wrap() {
    ({*yield() {}})
}

```
