## tokenizes: tokens

```
name[0,1] .[1,2] if[2,4] /[5,6] num[7,8] ;[8,9] name[10,11] .[11,12] in[12,14] /[15,16] num[17,18] ;[18,19] name[20,21] .[21,22] name[22,24] /[25,26] num[27,28] ;[28,29] name[30,32] /[33,34] num[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body[0]: ExpressionStatement[0,9]
    expression: BinaryExpression[0,8] operator="/"
      left: MemberExpression[0,4]
        object: Identifier[0,1] name="a"
        property: Identifier[2,4] name="if"
      right: Literal[7,8] value=2 raw="2"
  body[1]: ExpressionStatement[10,19]
    expression: BinaryExpression[10,18] operator="/"
      left: MemberExpression[10,14]
        object: Identifier[10,11] name="a"
        property: Identifier[12,14] name="in"
      right: Literal[17,18] value=2 raw="2"
  body[2]: ExpressionStatement[20,29]
    expression: BinaryExpression[20,28] operator="/"
      left: MemberExpression[20,24]
        object: Identifier[20,21] name="a"
        property: Identifier[22,24] name="of"
      right: Literal[27,28] value=2 raw="2"
  body[3]: ExpressionStatement[30,36]
    expression: BinaryExpression[30,36] operator="/"
      left: Identifier[30,32] name="of"
      right: Literal[35,36] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
a.if / 2;
a.in / 2;
a.of / 2;
of / 2;
```

## prints {"mode":"minify"}: code

```
a.if/2;a.in/2;a.of/2;of/2;
```

## prints {"mode":"copy"}: code

```
a.if / 2; a.in / 2; a.of / 2; of / 2
```
