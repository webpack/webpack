## tokenizes: tokens

```
comment[0,7|2,5|0,2]/* name[8,9] ([9,10] )[10,11] ;[11,12] comment[13,17|15,17|13,15]// name[18,19] ([19,20] )[20,21] ;[21,22] comment[23,35|25,33|23,25]/* name[36,37] ([37,38] )[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body[0]: ExpressionStatement[8,12]
    expression: CallExpression[8,11]
      callee: Identifier[8,9] name="x"
  body[1]: ExpressionStatement[18,22]
    expression: CallExpression[18,21]
      callee: Identifier[18,19] name="y"
  body[2]: ExpressionStatement[36,39]
    expression: CallExpression[36,39]
      callee: Identifier[36,37] name="z"
```

## prints {"mode":"beautify"}: code

```
x();
y();
z();
```

## prints {"mode":"minify"}: code

```
x();y();z();
```

## prints {"mode":"minify","compress":{},"format":{"comments":"all"}}: code

```
/* a */x();// b
y();
/*
 multi
*/z();
```

## prints {"mode":"copy"}: code

```
/* a */ x(); // b
y(); /*
 multi
*/ z()
```
