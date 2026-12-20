## tokenizes: tokens

```
name[0,1] =[1,2] !/~[2,3] !/~[3,4] ([4,5] !/~[5,6] name[6,7] &&[7,9] comment[9,14|11,12|9,11]/* name[14,15] )[15,16] ;[16,17] name[17,18] =[18,19] !/~[19,20] !/~[20,21] ([21,22] comment[22,27|24,25|22,24]/* !/~[27,28] name[28,29] &&[29,31] name[31,32] )[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body[0]: ExpressionStatement[0,17]
    expression: AssignmentExpression[0,16] operator="="
      left: Identifier[0,1] name="x"
      right: UnaryExpression[2,16] prefix operator="!"
        argument: UnaryExpression[3,16] prefix operator="!"
          argument: LogicalExpression[5,15] operator="&&"
            left: UnaryExpression[5,7] prefix operator="!"
              argument: Identifier[6,7] name="b"
            right: Identifier[14,15] name="c"
  body[1]: ExpressionStatement[17,33]
    expression: AssignmentExpression[17,33] operator="="
      left: Identifier[17,18] name="y"
      right: UnaryExpression[19,33] prefix operator="!"
        argument: UnaryExpression[20,33] prefix operator="!"
          argument: LogicalExpression[27,32] operator="&&"
            left: UnaryExpression[27,29] prefix operator="!"
              argument: Identifier[28,29] name="b"
            right: Identifier[31,32] name="c"
```

## prints {"mode":"beautify"}: code

```
x = !!(!b && c);
y = !!(!b && c);
```

## prints {"mode":"minify"}: code

```
x=!!(!b&&c);y=!!(!b&&c);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"format":{"comments":"all"}}: code

```
x=!!(!b&&/*c*/c),y=!!(/*k*/!b&&c);
```

## prints {"mode":"copy"}: code

```
x=!!(!b&&/*c*/c);y=!!(/*k*/!b&&c)
```
