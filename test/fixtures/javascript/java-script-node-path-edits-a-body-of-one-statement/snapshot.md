## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] )[5,6] name[7,8] ([8,9] )[9,10] ;[10,11] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: IfStatement[0,11]
    test: Identifier[4,5] name="x"
    consequent: ExpressionStatement[7,11]
      expression: CallExpression[7,10]
        callee: Identifier[7,8] name="a"
```

## prints {"mode":"beautify"}: code

```
if (x) a();
```

## prints {"mode":"minify"}: code

```
if(x)a();
```

## prints {"mode":"copy"}: code

```
if (x) a();

```
