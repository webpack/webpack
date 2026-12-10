## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] name[15,20] :[20,21] num[22,23] }[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="script"
  body: FunctionDeclaration[0,25]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,25]
      body: LabeledStatement[15,23]
        label: Identifier[15,20] name="await"
        body: ExpressionStatement[22,23]
          expression: Literal[22,23] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
throws: Cannot use keyword 'await' outside an async function (1:15)
```
