## tokenizes: tokens

```
name[0,1] ?.[1,3] name[3,4] .[4,5] name[5,6] .[6,7] name[7,8] .[8,9] name[9,10] ?.[10,12] name[12,13] name[15,16] .[16,17] name[17,18] .[18,19] name[19,20] ?.[20,22] name[22,23] .[23,24] name[24,25] .[25,26] name[26,27] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body[0]: ExpressionStatement[0,13]
    expression: ChainExpression[0,13]
      expression: MemberExpression[0,13] optional
        object: MemberExpression[0,10]
          object: MemberExpression[0,8]
            object: MemberExpression[0,6]
              object: MemberExpression[0,4] optional
                object: Identifier[0,1] name="a"
                property: Identifier[3,4] name="b"
              property: Identifier[5,6] name="c"
            property: Identifier[7,8] name="d"
          property: Identifier[9,10] name="e"
        property: Identifier[12,13] name="f"
  body[1]: ExpressionStatement[15,27]
    expression: ChainExpression[15,27]
      expression: MemberExpression[15,27]
        object: MemberExpression[15,25]
          object: MemberExpression[15,23] optional
            object: MemberExpression[15,20]
              object: MemberExpression[15,18]
                object: Identifier[15,16] name="a"
                property: Identifier[17,18] name="b"
              property: Identifier[19,20] name="c"
            property: Identifier[22,23] name="d"
          property: Identifier[24,25] name="e"
        property: Identifier[26,27] name="f"
```

## prints {"mode":"beautify"}: code

```
a?.b.c.d.e?.f;

a.b.c?.d.e.f;
```

## prints {"mode":"minify"}: code

```
a?.b.c.d.e?.f;a.b.c?.d.e.f;
```

## prints {"mode":"copy"}: code

```
a?.b.c.d.e?.f

a.b.c?.d.e.f

```
