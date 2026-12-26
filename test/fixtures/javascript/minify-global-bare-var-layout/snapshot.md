## tokenizes: tokens

```
var[0,3] name[4,5] ;[5,6] name[15,16] ([16,17] )[17,18] ;[18,19] var[28,31] name[32,33] =[34,35] name[36,37] ([37,38] )[38,39] ;[39,40] name[49,50] ([50,51] )[51,52] ;[52,53] for[62,65] ([66,67] var[67,70] name[71,72] ;[72,73] num[74,75] ;[75,76] )[76,77] name[78,79] ([79,80] )[80,81] ;[81,82] var[91,94] name[95,96] ;[96,97] end=98
```

## parses: tree

```
Program[0,98] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="var"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: ExpressionStatement[15,19]
    expression: CallExpression[15,18]
      callee: Identifier[15,16] name="w"
  body[2]: VariableDeclaration[28,40] kind="var"
    declarations: VariableDeclarator[32,39]
      id: Identifier[32,33] name="b"
      init: CallExpression[36,39]
        callee: Identifier[36,37] name="x"
  body[3]: ExpressionStatement[49,53]
    expression: CallExpression[49,52]
      callee: Identifier[49,50] name="y"
  body[4]: ForStatement[62,82]
    init: VariableDeclaration[67,72] kind="var"
      declarations: VariableDeclarator[71,72]
        id: Identifier[71,72] name="c"
    test: Literal[74,75] value=0 raw="0"
    body: ExpressionStatement[78,82]
      expression: CallExpression[78,81]
        callee: Identifier[78,79] name="z"
  body[5]: VariableDeclaration[91,97] kind="var"
    declarations: VariableDeclarator[95,96]
      id: Identifier[95,96] name="d"
```

## prints {"mode":"beautify"}: code

```
var a;
w();
var b = x();
y();
for (var c; 0;) z();
var d;
```

## prints {"mode":"minify"}: code

```
var a;w();var b=x();y();for(var c;0;)z();var d;
```

## prints {"mode":"minify","module":false,"ecma":2020,"compress":{"ecma":2020},"mangle":false}: code

```
var a;w();var b=x();y();var c,d;
```

## prints {"mode":"minify","module":false,"ecma":2020,"compress":{"ecma":2020,"join_vars":false},"mangle":false}: code

```
var a;w();var b=x();y();var c;var d;
```

## prints {"mode":"copy"}: code

```
var a;
        w();
        var b = x();
        y();
        for (var c; 0;) z();
        var d;

```
