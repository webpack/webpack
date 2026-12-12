## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] name[10,15] function[16,24] ([24,25] name[25,32] )[32,33] {[34,35] name[36,41] name[42,49] ;[49,50] }[51,52] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body: VariableDeclaration[0,52] kind="var"
    declarations: VariableDeclarator[4,52]
      id: Identifier[4,7] name="foo"
      init: FunctionExpression[10,52] async
        params: Identifier[25,32] name="promise"
        body: BlockStatement[34,52]
          body: ExpressionStatement[36,50]
            expression: AwaitExpression[36,49]
              argument: Identifier[42,49] name="promise"
```

## prints {"mode":"beautify"}: code

```
var foo =
  async function(promise) {
    await promise;
  };
```

## prints {"mode":"minify"}: code

```
var foo=async function(promise){await promise};
```

## prints {"mode":"copy"}: code

```
var foo = async function(promise) { await promise; }
```
