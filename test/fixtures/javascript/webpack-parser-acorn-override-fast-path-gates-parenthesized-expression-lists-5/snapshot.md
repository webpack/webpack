## tokenizes: tokens

```
([0,1] name[1,6] =[7,8] ([9,10] name[10,15] )[15,16] ,[16,17] )[17,18] =>[19,21] ([22,23] name[23,28] )[28,29] ;[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: ExpressionStatement[0,30]
    expression: ArrowFunctionExpression[0,29] expression
      params: AssignmentPattern[1,16]
        left: Identifier[1,6] name="first"
        right: Identifier[10,15] name="value"
      body: Identifier[23,28] name="first"
```

## prints {"mode":"beautify"}: code

```
(first = value) => first;
```

## prints {"mode":"minify"}: code

```
(first=value)=>first;
```

## prints {"mode":"copy"}: code

```
(first = (value),) => (first);
```
