## tokenizes: tokens

```
([0,1] void[1,5] name[6,9] )[9,10] ??[11,13] ([14,15] name[15,19] ==/!=/===/!==[20,23] name[24,28] )[28,29] ;[29,30] name[30,33] name[34,38] =[38,39] num[39,40] ;[40,41] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body[0]: ExpressionStatement[0,30]
    expression: LogicalExpression[0,29] operator="??"
      left: UnaryExpression[1,9] prefix operator="void"
        argument: Identifier[6,9] name="foo"
      right: BinaryExpression[15,28] operator="!=="
        left: Identifier[15,19] name="bar1"
        right: Identifier[24,28] name="bar2"
  body[1]: VariableDeclaration[30,41] kind="let"
    declarations: VariableDeclarator[34,40]
      id: Identifier[34,38] name="bar2"
      init: Literal[39,40] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
void foo ?? bar1 !== bar2;
let bar2 = 1;
```

## prints {"mode":"minify"}: code

```
void foo??bar1!==bar2;let bar2=1;
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":false,"module":false,"ecma":2020,"mode":"minify"}: code

```
foo,bar1,bar2;let bar2=1;
```

## prints {"mode":"copy"}: code

```
(void foo) ?? (bar1 !== bar2);let bar2=1;

```
