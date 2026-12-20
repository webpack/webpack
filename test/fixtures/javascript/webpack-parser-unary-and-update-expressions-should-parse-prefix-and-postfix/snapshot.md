## tokenizes: tokens

```
!/~[0,1] name[1,2] ;[2,3] name[4,5] ++/--[5,7] ;[7,8] ++/--[9,11] name[11,12] ;[12,13] typeof[14,20] name[21,22] ;[22,23] name[24,25] **[26,28] +/-[29,30] name[30,31] ;[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body[0]: ExpressionStatement[0,3]
    expression: UnaryExpression[0,2] prefix operator="!"
      argument: Identifier[1,2] name="x"
  body[1]: ExpressionStatement[4,8]
    expression: UpdateExpression[4,7] operator="++"
      argument: Identifier[4,5] name="y"
  body[2]: ExpressionStatement[9,13]
    expression: UpdateExpression[9,12] prefix operator="--"
      argument: Identifier[11,12] name="z"
  body[3]: ExpressionStatement[14,23]
    expression: UnaryExpression[14,22] prefix operator="typeof"
      argument: Identifier[21,22] name="w"
  body[4]: ExpressionStatement[24,32]
    expression: BinaryExpression[24,31] operator="**"
      left: Identifier[24,25] name="a"
      right: UnaryExpression[29,31] prefix operator="-"
        argument: Identifier[30,31] name="b"
```

## prints {"mode":"beautify"}: code

```
!x;
y++;
--z;
typeof w;
a ** -b;
```

## prints {"mode":"minify"}: code

```
!x;y++;--z;typeof w;a**-b;
```

## prints {"mode":"copy"}: code

```
!x; y++; --z; typeof w; a ** -b;
```
