## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[13,14] .[14,15] name[15,20] ;[20,21] name[21,26] :[26,27] ;[27,28] }[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="script"
  body: FunctionDeclaration[0,29]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,29]
      body[0]: ExpressionStatement[13,21]
        expression: MemberExpression[13,20]
          object: Identifier[13,14] name="a"
          property: Identifier[15,20] name="await"
      body[1]: LabeledStatement[21,28]
        label: Identifier[21,26] name="yield"
        body: EmptyStatement[27,28]
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'yield' is reserved (1:21)
```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["FunctionDeclaration"],"exit":false,"at":[{"type":"FunctionDeclaration","do":"setFlag","args":[{"Flag":"async"},true]}]}}: code

```
async function f(){a.await;yield:;}
```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["FunctionDeclaration"],"exit":false,"at":[{"type":"FunctionDeclaration","do":"setFlag","args":[{"Flag":"async"},true]}]}}: visits

```
FunctionDeclaration[0,29] !setFlag
```
