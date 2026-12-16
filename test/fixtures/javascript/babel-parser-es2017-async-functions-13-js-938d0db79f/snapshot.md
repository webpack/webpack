## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] name[10,11] )[11,12] {[13,14] name[15,20] function[21,29] name[30,35] ([35,36] )[36,37] {[38,39] name[40,45] name[46,47] }[48,49] }[50,51] )[51,52] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body: ExpressionStatement[0,52]
    expression: FunctionExpression[1,51]
      params: Identifier[10,11] name="x"
      body: BlockStatement[13,51]
        body: FunctionDeclaration[15,49] async
          id: Identifier[30,35] name="inner"
          body: BlockStatement[38,49]
            body: ExpressionStatement[40,47]
              expression: AwaitExpression[40,47]
                argument: Identifier[46,47] name="x"
```

## prints {"mode":"beautify"}: code

```
(
  function (x) {
    async function inner() {
      await x;
    }
  }
);
```

## prints {"mode":"minify"}: code

```
(function(x){async function inner(){await x}});
```

## prints {"mode":"copy"}: code

```
(function(x) { async function inner() { await x } })
```
