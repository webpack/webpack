## tokenizes: tokens

```
if[0,2] ([2,3] name[3,8] )[8,9] name[9,10] ([10,11] )[11,12] ;[12,13] name[13,14] ([14,15] name[15,22] ,[22,23] name[23,24] )[24,25] ;[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body[0]: IfStatement[0,13]
    test: Identifier[3,8] name="DEBUG"
    consequent: ExpressionStatement[9,13]
      expression: CallExpression[9,12]
        callee: Identifier[9,10] name="x"
  body[1]: ExpressionStatement[13,26]
    expression: CallExpression[13,25]
      callee: Identifier[13,14] name="g"
      arguments[0]: Identifier[15,22] name="VERSION"
      arguments[1]: Identifier[23,24] name="O"
```

## prints {"mode":"beautify"}: code

```
if (DEBUG) x();
g(VERSION, O);
```

## prints {"mode":"minify"}: code

```
if(DEBUG)x();g(VERSION,O);
```

## prints {"mode":"minify","compress":{"global_defs":{"DEBUG":false,"VERSION":"1.2","@code":"x","O":{}}},"mangle":false}: code

```
g("1.2",O);
```

## prints {"mode":"copy"}: code

```
if(DEBUG)x();g(VERSION,O);
```
