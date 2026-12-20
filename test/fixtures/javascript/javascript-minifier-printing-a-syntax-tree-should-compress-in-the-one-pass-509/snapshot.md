## tokenizes: tokens

```
name[0,1] =[1,2] !/~[2,3] ([3,4] comment[4,9|6,7|4,6]/* name[9,10] ==/!=/===/!==[10,12] name[12,13] )[13,14] ;[14,15] if[15,17] ([17,18] name[18,19] &&[19,21] comment[21,26|23,24|21,23]/* true[26,30] )[30,31] name[31,32] ([32,33] )[33,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body[0]: ExpressionStatement[0,15]
    expression: AssignmentExpression[0,14] operator="="
      left: Identifier[0,1] name="x"
      right: UnaryExpression[2,14] prefix operator="!"
        argument: BinaryExpression[9,13] operator="=="
          left: Identifier[9,10] name="a"
          right: Identifier[12,13] name="b"
  body[1]: IfStatement[15,34]
    test: LogicalExpression[18,30] operator="&&"
      left: Identifier[18,19] name="a"
      right: Literal[26,30] value=true raw="true"
    consequent: ExpressionStatement[31,34]
      expression: CallExpression[31,34]
        callee: Identifier[31,32] name="b"
```

## prints {"mode":"beautify"}: code

```
x = !(a == b);
if (a && true) b();
```

## prints {"mode":"minify"}: code

```
x=!(a==b);if(a&&true)b();
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false,"format":{"comments":"all"}}: code

```
x=!(/*c*/a==b);if(a&&/*k*/1)b();
```

## prints {"mode":"copy"}: code

```
x=!(/*c*/a==b);if(a&&/*k*/true)b()
```
