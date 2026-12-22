## tokenizes: tokens

```
name[0,1] ?.[1,3] name[3,4] .[4,5] name[5,6] .[6,7] name[7,8] ;[8,9] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: ChainExpression[0,8]
      expression: MemberExpression[0,8]
        object: MemberExpression[0,6]
          object: MemberExpression[0,4] optional
            object: Identifier[0,1] name="a"
            property: Identifier[3,4] name="b"
          property: Identifier[5,6] name="c"
        property: Identifier[7,8] name="d"
```

## prints {"mode":"beautify"}: code

```
a?.b.c.d;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["MemberExpression"],"exit":false,"at":[{"type":"MemberExpression","nth":1,"do":"setFlag","args":[{"Flag":"optional"},true]}]}}: code

```
a?.b?.c.d;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["MemberExpression"],"exit":false,"at":[{"type":"MemberExpression","nth":1,"do":"setFlag","args":[{"Flag":"optional"},true]}]}}: visits

```
MemberExpression[0,8]
MemberExpression[0,6] !setFlag
MemberExpression[0,4]
```
