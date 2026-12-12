## tokenizes: tokens

```
[[0,1] name[1,2] ,[2,3] name[4,5] ][5,6] =[7,8] [[9,10] name[10,11] ,[11,12] name[13,14] ][14,15] ;[15,16] ([17,18] {[18,19] name[20,21] ,[21,22] name[23,24] }[25,26] =[27,28] name[29,30] )[30,31] ;[31,32] [[33,34] name[34,35] .[35,36] name[36,37] ,[37,38] name[39,40] [[40,41] name[41,42] ][42,43] ][43,44] =[45,46] name[47,48] ;[48,49] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body[0]: ExpressionStatement[0,16]
    expression: AssignmentExpression[0,15] operator="="
      left: ArrayPattern[0,6]
        elements[0]: Identifier[1,2] name="a"
        elements[1]: Identifier[4,5] name="b"
      right: ArrayExpression[9,15]
        elements[0]: Identifier[10,11] name="b"
        elements[1]: Identifier[13,14] name="a"
  body[1]: ExpressionStatement[17,32]
    expression: AssignmentExpression[18,30] operator="="
      left: ObjectPattern[18,26]
        properties[0]: Property[20,21] shorthand kind="init"
          key: Identifier[20,21] name="a"
          value: Identifier[20,21] name="a"
        properties[1]: Property[23,24] shorthand kind="init"
          key: Identifier[23,24] name="b"
          value: Identifier[23,24] name="b"
      right: Identifier[29,30] name="c"
  body[2]: ExpressionStatement[33,49]
    expression: AssignmentExpression[33,48] operator="="
      left: ArrayPattern[33,44]
        elements[0]: MemberExpression[34,37]
          object: Identifier[34,35] name="a"
          property: Identifier[36,37] name="b"
        elements[1]: MemberExpression[39,43] computed
          object: Identifier[39,40] name="c"
          property: Identifier[41,42] name="d"
      right: Identifier[47,48] name="e"
```

## prints {"mode":"beautify"}: code

```
[a, b] = [b, a];
({ a, b } = c);
[a.b, c[d]] = e;
```

## prints {"mode":"minify"}: code

```
[a,b]=[b,a];({a,b}=c);[a.b,c[d]]=e;
```

## prints {"mode":"copy"}: code

```
[a, b] = [b, a]; ({ a, b } = c); [a.b, c[d]] = e;
```
