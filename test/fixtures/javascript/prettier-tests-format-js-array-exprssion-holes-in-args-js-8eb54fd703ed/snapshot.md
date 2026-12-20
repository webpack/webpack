## tokenizes: tokens

```
new[0,3] name[4,8] ([8,9] )[9,10] .[13,14] name[14,18] ([18,19] )[19,20] .[23,24] name[24,28] ([28,29] [[29,30] ,[30,31] num[32,33] ][33,34] )[34,35] .[38,39] name[39,43] ([43,44] )[44,45] ;[45,46] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body: ExpressionStatement[0,46]
    expression: CallExpression[0,45]
      callee: MemberExpression[0,43]
        object: CallExpression[0,35]
          callee: MemberExpression[0,28]
            object: CallExpression[0,20]
              callee: MemberExpression[0,18]
                object: NewExpression[0,10]
                  callee: Identifier[4,8] name="Test"
                property: Identifier[14,18] name="test"
            property: Identifier[24,28] name="test"
          arguments: ArrayExpression[29,34]
            elements[0]: null
            elements[1]: Literal[32,33] value=0 raw="0"
        property: Identifier[39,43] name="test"
```

## prints {"mode":"beautify"}: code

```
(new Test()).test().test([, 0]).test();
```

## prints {"mode":"minify"}: code

```
(new Test).test().test([,0]).test();
```

## prints {"mode":"copy"}: code

```
new Test()
  .test()
  .test([, 0])
  .test();

```
