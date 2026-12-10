## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] [[12,13] ,[13,14] ][14,15] .[15,16] name[16,22] ([22,23] )[23,24] .[24,25] name[25,31] ([31,32] num[32,33] )[33,34] .[34,35] name[35,39] ([39,40] )[40,41] )[41,42] ;[42,43] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body: ExpressionStatement[0,43]
    expression: CallExpression[0,42]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: CallExpression[12,41]
        callee: MemberExpression[12,39]
          object: CallExpression[12,34]
            callee: MemberExpression[12,31]
              object: CallExpression[12,24]
                callee: MemberExpression[12,22]
                  object: ArrayExpression[12,15]
                    elements: null
                  property: Identifier[16,22] name="concat"
              property: Identifier[25,31] name="concat"
            arguments: Literal[32,33] value=1 raw="1"
          property: Identifier[35,39] name="join"
```

## prints {"mode":"beautify"}: code

```
console.log([ ,  ].concat().concat(1).join());
```

## prints {"mode":"minify"}: code

```
console.log([,].concat().concat(1).join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log([,].concat(1).join());
```
