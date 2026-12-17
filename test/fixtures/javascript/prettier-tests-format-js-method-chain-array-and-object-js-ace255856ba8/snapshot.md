## tokenizes: tokens

```
name[0,3] .[3,4] name[4,5] ([5,6] )[6,7] .[7,8] name[8,9] ([9,10] )[10,11] .[11,12] name[12,13] ([13,14] [[14,15] name[15,16] ,[16,17] name[18,19] ][19,20] )[20,21] name[23,26] .[26,27] name[27,28] ([28,29] )[29,30] .[30,31] name[31,32] ([32,33] )[33,34] .[34,35] name[35,36] ([36,37] {[37,38] name[38,39] ,[39,40] name[41,42] }[42,43] )[43,44] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body[0]: ExpressionStatement[0,21]
    expression: CallExpression[0,21]
      callee: MemberExpression[0,13]
        object: CallExpression[0,11]
          callee: MemberExpression[0,9]
            object: CallExpression[0,7]
              callee: MemberExpression[0,5]
                object: Identifier[0,3] name="foo"
                property: Identifier[4,5] name="a"
            property: Identifier[8,9] name="b"
        property: Identifier[12,13] name="c"
      arguments: ArrayExpression[14,20]
        elements[0]: Identifier[15,16] name="n"
        elements[1]: Identifier[18,19] name="o"
  body[1]: ExpressionStatement[23,44]
    expression: CallExpression[23,44]
      callee: MemberExpression[23,36]
        object: CallExpression[23,34]
          callee: MemberExpression[23,32]
            object: CallExpression[23,30]
              callee: MemberExpression[23,28]
                object: Identifier[23,26] name="foo"
                property: Identifier[27,28] name="a"
            property: Identifier[31,32] name="b"
        property: Identifier[35,36] name="c"
      arguments: ObjectExpression[37,43]
        properties[0]: Property[38,39] shorthand kind="init"
          key: Identifier[38,39] name="n"
          value: Identifier[38,39] name="n"
        properties[1]: Property[41,42] shorthand kind="init"
          key: Identifier[41,42] name="o"
          value: Identifier[41,42] name="o"
```

## prints {"mode":"beautify"}: code

```
foo.a().b().c([n, o]);

foo.a().b().c({ n: n, o: o });
```

## prints {"mode":"minify"}: code

```
foo.a().b().c([n,o]);foo.a().b().c({n:n,o:o});
```

## prints {"mode":"copy"}: code

```
foo.a().b().c([n, o])

foo.a().b().c({n, o})

```
