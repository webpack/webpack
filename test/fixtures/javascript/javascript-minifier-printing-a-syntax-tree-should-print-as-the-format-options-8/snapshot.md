## tokenizes: tokens

```
name[0,1] =[2,3] ([4,5] comment[6,13|8,11|6,8]/* name[14,15] comment[16,23|18,21|16,18]/* )[24,25] ;[26,27] name[28,29] =[30,31] ([32,33] comment[34,38|36,38|34,36]// name[40,41] )[41,42] ;[42,43] name[44,45] =[46,47] ([48,49] comment[50,57|52,55|50,52]/* name[58,59] )[59,60] end=60
```

## parses: tree

```
Program[0,60] sourceType="module"
  body[0]: ExpressionStatement[0,27]
    expression: AssignmentExpression[0,25] operator="="
      left: Identifier[0,1] name="a"
      right: Identifier[14,15] name="b"
  body[1]: ExpressionStatement[28,43]
    expression: AssignmentExpression[28,42] operator="="
      left: Identifier[28,29] name="c"
      right: Identifier[40,41] name="d"
  body[2]: ExpressionStatement[44,60]
    expression: AssignmentExpression[44,60] operator="="
      left: Identifier[44,45] name="e"
      right: Identifier[58,59] name="f"
```

## prints {"mode":"beautify"}: code

```
a = b;
c = d;
e = f;
```

## prints {"mode":"minify"}: code

```
a=b;c=d;e=f;
```

## prints {"mode":"minify","compress":{},"format":{"comments":"all"}}: code

```
a=/* x */b/* y */,c=// l
d;e=
/* z */f;
```

## prints {"mode":"copy"}: code

```
a = ( /* x */ b /* y */ ) ; c = ( // l
 d); e = (
/* z */ f)
```
