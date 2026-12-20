## tokenizes: tokens

```
var[0,3] name[4,6] =[7,8] num[9,10] ,[10,11] name[12,13] =[14,15] num[16,17] ,[17,18] name[19,20] =[21,22] num[23,24] ,[24,25] name[26,27] ;[27,28] name[29,30] =[31,32] name[33,34] name[35,37] regexp[38,43|39,42]=/ x / num[44,45] ;[45,46] name[47,48] =[49,50] name[51,52] name[53,55] regexp[56,61|57,60]=/ x / num[62,63] ;[63,64] for[65,68] ([69,70] var[70,73] name[74,75] name[76,78] regexp[79,83|80,81|82,83]=/x/g )[83,84] ;[84,85] for[86,89] ([90,91] name[91,93] name[94,96] regexp[97,101|98,99|100,101]=/x/g )[101,102] ;[102,103] end=104
```

## parses: tree

```
Program[0,104] sourceType="module"
  body[0]: VariableDeclaration[0,28] kind="var"
    declarations[0]: VariableDeclarator[4,10]
      id: Identifier[4,6] name="of"
      init: Literal[9,10] value=4 raw="4"
    declarations[1]: VariableDeclarator[12,17]
      id: Identifier[12,13] name="a"
      init: Literal[16,17] value=1 raw="1"
    declarations[2]: VariableDeclarator[19,24]
      id: Identifier[19,20] name="x"
      init: Literal[23,24] value=2 raw="2"
    declarations[3]: VariableDeclarator[26,27]
      id: Identifier[26,27] name="b"
  body[1]: ExpressionStatement[29,34]
    expression: AssignmentExpression[29,34] operator="="
      left: Identifier[29,30] name="b"
      right: Identifier[33,34] name="a"
  body[2]: ExpressionStatement[35,46]
    expression: BinaryExpression[35,45] operator="/"
      left: BinaryExpression[35,41] operator="/"
        left: Identifier[35,37] name="of"
        right: Identifier[40,41] name="x"
      right: Literal[44,45] value=1 raw="1"
  body[3]: ExpressionStatement[47,52]
    expression: AssignmentExpression[47,52] operator="="
      left: Identifier[47,48] name="b"
      right: Identifier[51,52] name="x"
  body[4]: ExpressionStatement[53,64]
    expression: BinaryExpression[53,63] operator="/"
      left: BinaryExpression[53,59] operator="/"
        left: Identifier[53,55] name="of"
        right: Identifier[58,59] name="x"
      right: Literal[62,63] value=1 raw="1"
  body[5]: ForOfStatement[65,85]
    left: VariableDeclaration[70,75] kind="var"
      declarations: VariableDeclarator[74,75]
        id: Identifier[74,75] name="i"
    right: Literal[79,83] raw="/x/g"
    body: EmptyStatement[84,85]
  body[6]: ForOfStatement[86,103]
    left: Identifier[91,93] name="of"
    right: Literal[97,101] raw="/x/g"
    body: EmptyStatement[102,103]
```

## prints {"mode":"beautify"}: code

```
var of = 4, a = 1, x = 2, b;
b = a;
of / x / 1;
b = x;
of / x / 1;
for (var i of /x/g) ;
for (of of /x/g) ;
```

## prints {"mode":"minify"}: code

```
var of=4,a=1,x=2,b;b=a;of/x/1;b=x;of/x/1;for(var i of/x/g);for(of of/x/g);
```

## prints {"mode":"copy"}: code

```
var of = 4, a = 1, x = 2, b;
b = a
of / x / 1;
b = x
of
/ x / 1;
for (var i of /x/g);
for (of of /x/g);

```
