## tokenizes: tokens

```
name[0,6] .[6,7] name[7,10] ([10,11] )[11,12] .[12,13] name[13,16] ([16,17] )[17,18] .[18,19] name[19,22] ([22,23] )[23,24] ;[24,25] name[27,30] ([30,31] )[31,32] .[32,33] name[33,36] ([36,37] )[37,38] .[38,39] name[39,42] ([42,43] )[43,44] ;[44,45] name[47,50] ([50,51] )[51,52] .[52,53] name[53,56] .[56,57] name[57,60] ([60,61] )[61,62] ;[62,63] end=64
```

## parses: tree

```
Program[0,64] sourceType="module"
  body[0]: ExpressionStatement[0,25]
    expression: CallExpression[0,24]
      callee: MemberExpression[0,22]
        object: CallExpression[0,18]
          callee: MemberExpression[0,16]
            object: CallExpression[0,12]
              callee: MemberExpression[0,10]
                object: Identifier[0,6] name="object"
                property: Identifier[7,10] name="foo"
            property: Identifier[13,16] name="bar"
        property: Identifier[19,22] name="baz"
  body[1]: ExpressionStatement[27,45]
    expression: CallExpression[27,44]
      callee: MemberExpression[27,42]
        object: CallExpression[27,38]
          callee: MemberExpression[27,36]
            object: CallExpression[27,32]
              callee: Identifier[27,30] name="foo"
            property: Identifier[33,36] name="bar"
        property: Identifier[39,42] name="baz"
  body[2]: ExpressionStatement[47,63]
    expression: CallExpression[47,62]
      callee: MemberExpression[47,60]
        object: MemberExpression[47,56]
          object: CallExpression[47,52]
            callee: Identifier[47,50] name="foo"
          property: Identifier[53,56] name="bar"
        property: Identifier[57,60] name="baz"
```

## prints {"mode":"beautify"}: code

```
object.foo().bar().baz();

foo().bar().baz();

foo().bar.baz();
```

## prints {"mode":"minify"}: code

```
object.foo().bar().baz();foo().bar().baz();foo().bar.baz();
```

## prints {"mode":"copy"}: code

```
object.foo().bar().baz();

foo().bar().baz();

foo().bar.baz();

```
