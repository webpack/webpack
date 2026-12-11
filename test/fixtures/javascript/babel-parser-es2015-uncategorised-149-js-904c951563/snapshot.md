## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] {[8,9] *[9,10] [[10,11] name[11,15] ][15,16] ([16,17] )[17,18] {[19,20] name[21,26] *[27,28] name[28,29] ;[29,30] }[31,32] }[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: VariableDeclaration[0,33] kind="var"
    declarations: VariableDeclarator[4,33]
      id: Identifier[4,5] name="x"
      init: ObjectExpression[8,33]
        properties: Property[9,32] computed method kind="init"
          key: Identifier[11,15] name="test"
          value: FunctionExpression[16,32] generator
            body: BlockStatement[19,32]
              body: ExpressionStatement[21,30]
                expression: YieldExpression[21,29] delegate
                  argument: Identifier[28,29] name="v"
```

## prints {"mode":"beautify"}: code

```
var x =
  {
    * [test]() {
      yield* v;
    }
  };
```

## prints {"mode":"minify"}: code

```
var x={*[test](){yield*v}};
```

## prints {"mode":"copy"}: code

```
var x = {*[test]() { yield *v; }}
```
