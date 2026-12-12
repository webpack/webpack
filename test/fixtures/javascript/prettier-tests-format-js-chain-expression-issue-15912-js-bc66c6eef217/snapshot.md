## tokenizes: tokens

```
name[0,4] ([4,5] )[5,6] .[9,10] name[10,15] ([15,16] )[16,17] .[20,21] name[21,26] ([26,27] name[27,32] ?.[32,34] name[34,43] )[43,44] ;[44,45] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body: ExpressionStatement[0,45]
    expression: CallExpression[0,44]
      callee: MemberExpression[0,26]
        object: CallExpression[0,17]
          callee: MemberExpression[0,15]
            object: CallExpression[0,6]
              callee: Identifier[0,4] name="test"
            property: Identifier[10,15] name="test2"
        property: Identifier[21,26] name="test2"
      arguments: ChainExpression[27,43]
        expression: MemberExpression[27,43] optional
          object: Identifier[27,32] name="thing"
          property: Identifier[34,43] name="something"
```

## prints {"mode":"beautify"}: code

```
test().test2().test2(thing?.something);
```

## prints {"mode":"copy"}: code

```
test()
  .test2()
  .test2(thing?.something);

```
