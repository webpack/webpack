## tokenizes: tokens

```
name[0,1] [[1,2] num[2,3] +/-[3,4] num[4,5] ][5,6] ;[6,7] end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: MemberExpression[0,6] computed
      object: Identifier[0,1] name="a"
      property: BinaryExpression[2,5] operator="+"
        left: Literal[2,3] value=1 raw="1"
        right: Literal[4,5] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
a[1 + 1];
```

## prints {"mode":"minify"}: code

```
a[1+1];
```

## prints {"mode":"copy"}: code

```
a[1+1];
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["MemberExpression"],"exit":false,"at":[{"type":"MemberExpression","do":"setFlag","args":[{"Flag":"computed"},false]}]}}: code

```
a[1+1];
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["MemberExpression"],"exit":false,"at":[{"type":"MemberExpression","do":"setFlag","args":[{"Flag":"computed"},false]}]}}: visits

```
MemberExpression[0,6] !setFlag: javascript syntax: a MemberExpression's computed cannot be cleared: its BinaryExpression key is no name
```
