## tokenizes: tokens

```
if[0,2] ([3,4] name[4,8] /[9,10] num[11,12] ||[13,15] name[16,17] /[18,19] num[20,21] )[21,22] name[23,27] ([27,28] )[28,29] ;[29,30] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: IfStatement[0,30]
    test: LogicalExpression[4,21] operator="||"
      left: BinaryExpression[4,12] operator="/"
        left: Identifier[4,8] name="café"
        right: Literal[11,12] value=2 raw="2"
      right: BinaryExpression[16,21] operator="/"
        left: Identifier[16,17] name="x"
        right: Literal[20,21] value=3 raw="3"
    consequent: ExpressionStatement[23,30]
      expression: CallExpression[23,29]
        callee: Identifier[23,27] name="side"
```

## prints {"mode":"beautify"}: code

```
if (café / 2 || x / 3) side();
```

## prints {"mode":"minify"}: code

```
if(café/2||x/3)side();
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":false}}: code

```
if(café/2||x/3)side();
```

## prints {"mode":"copy"}: code

```
if (café / 2 || x / 3) side();

```
