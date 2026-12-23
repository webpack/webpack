## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] ([5,6] )[6,7] ||[8,10] true[11,15] )[15,16] name[17,18] ([18,19] )[19,20] ;[20,21] if[22,24] ([25,26] name[26,27] ([27,28] )[28,29] &&[30,32] true[33,37] )[37,38] name[39,40] ([40,41] )[41,42] ;[42,43] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body[0]: IfStatement[0,21]
    test: LogicalExpression[4,15] operator="||"
      left: CallExpression[4,7]
        callee: Identifier[4,5] name="x"
      right: Literal[11,15] value=true raw="true"
    consequent: ExpressionStatement[17,21]
      expression: CallExpression[17,20]
        callee: Identifier[17,18] name="y"
  body[1]: IfStatement[22,43]
    test: LogicalExpression[26,37] operator="&&"
      left: CallExpression[26,29]
        callee: Identifier[26,27] name="x"
      right: Literal[33,37] value=true raw="true"
    consequent: ExpressionStatement[39,43]
      expression: CallExpression[39,42]
        callee: Identifier[39,40] name="y"
```

## prints {"mode":"beautify"}: code

```
if (x() || true) y();
if (x() && true) y();
```

## prints {"mode":"minify"}: code

```
if(x()||true)y();if(x()&&true)y();
```

## prints {"compress":{"defaults":true,"booleans":true,"conditionals":true,"evaluate":true,"passes":2,"side_effects":true},"mangle":false,"mode":"minify"}: code

```
x(),y();x()&&y();
```

## prints {"mode":"copy"}: code

```
if (x() || true) y();
if (x() && true) y();

```

## prints {"mode":"minify","compress":{"defaults":true,"passes":10},"mangle":false}: code

```
x(),y();x()&&y();
```
