## tokenizes: tokens

```
name[0,1] .[1,2] name[2,3] ([3,4] )[4,5] .[5,6] name[6,7] ([7,8] )[8,9] .[9,10] name[10,11] ([11,12] )[12,13] .[13,14] name[14,15] ([15,16] )[16,17] ;[17,18] end=18
```

## parses: tree

```
length 648, sha256 85ad993b4a962393
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,18]
    expression: CallExpression[0,17]
      callee: MemberExpression[0,15]
        object: CallExpression[0,13]
          callee: Mem
…

                    property: Identifier[2,3] name="b"
                property: Identifier[6,7] name="b"
            property: Identifier[10,11] name="b"
        property: Identifier[14,15] name="b"
```

## prints {"mode":"beautify"}: code

```
a.b().b().b().b();
```
