## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] {[8,9] name[10,11] :[11,12] num[13,14] ,[14,15] name[16,21] name[22,25] ([25,26] name[26,33] )[33,34] {[35,36] name[37,42] name[43,50] }[51,52] }[53,54] end=54
```

## parses: tree

```
Program[0,54] sourceType="module"
  body: VariableDeclaration[0,54] kind="var"
    declarations: VariableDeclarator[4,54]
      id: Identifier[4,5] name="o"
      init: ObjectExpression[8,54]
        properties[0]: Property[10,14] kind="init"
          key: Identifier[10,11] name="a"
          value: Literal[13,14] value=1 raw="1"
        properties[1]: Property[16,52] method kind="init"
          key: Identifier[22,25] name="foo"
          value: FunctionExpression[25,52] async
            params: Identifier[26,33] name="promise"
            body: BlockStatement[35,52]
              body: ExpressionStatement[37,50]
                expression: AwaitExpression[37,50]
                  argument: Identifier[43,50] name="promise"
```

## prints {"mode":"beautify"}: code

```
var o =
  {
    a: 1,
    async foo(promise) {
      await promise;
    }
  };
```

## prints {"mode":"minify"}: code

```
var o={a:1,async foo(promise){await promise}};
```

## prints {"mode":"copy"}: code

```
var o = { a: 1, async foo(promise) { await promise } }
```
