## tokenizes: tokens

```
name[0,1] =[1,2] name[2,3] |[3,4] comment[4,9|6,7|4,6]/* ([9,10] name[10,11] |[11,12] name[12,13] )[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: AssignmentExpression[0,14] operator="="
      left: Identifier[0,1] name="x"
      right: BinaryExpression[2,14] operator="|"
        left: Identifier[2,3] name="a"
        right: BinaryExpression[10,13] operator="|"
          left: Identifier[10,11] name="b"
          right: Identifier[12,13] name="c"
```

## prints {"mode":"beautify"}: code

```
x = a | (b | c);
```

## prints {"mode":"minify"}: code

```
x=a|(b|c);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"format":{"comments":"all"}}: code

```
x=a|(/*k*/b|c);
```

## prints {"mode":"copy"}: code

```
x=a|/*k*/(b|c)
```
