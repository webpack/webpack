## tokenizes: tokens

```
name[0,1] .[1,2] in[2,4] /[5,6] name[7,8] ;[8,9] name[10,11] .[11,12] name[12,14] /[15,16] name[17,18] ;[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body[0]: ExpressionStatement[0,9]
    expression: BinaryExpression[0,8] operator="/"
      left: MemberExpression[0,4]
        object: Identifier[0,1] name="a"
        property: Identifier[2,4] name="in"
      right: Identifier[7,8] name="b"
  body[1]: ExpressionStatement[10,19]
    expression: BinaryExpression[10,18] operator="/"
      left: MemberExpression[10,14]
        object: Identifier[10,11] name="a"
        property: Identifier[12,14] name="of"
      right: Identifier[17,18] name="c"
```

## prints {"mode":"beautify"}: code

```
a.in / b;
a.of / c;
```

## prints {"mode":"minify"}: code

```
a.in/b;a.of/c;
```

## prints {"mode":"copy"}: code

```
a.in / b; a.of / c;
```
