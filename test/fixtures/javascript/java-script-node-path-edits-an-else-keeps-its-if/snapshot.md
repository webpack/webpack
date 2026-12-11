## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] )[5,6] name[7,8] ([8,9] )[9,10] ;[10,11] else[12,16] name[17,18] ;[18,19] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: IfStatement[0,19]
    test: Identifier[4,5] name="a"
    consequent: ExpressionStatement[7,11]
      expression: CallExpression[7,10]
        callee: Identifier[7,8] name="x"
    alternate: ExpressionStatement[17,19]
      expression: Identifier[17,18] name="e"
```

## prints {"mode":"beautify"}: code

```
if (a) x(); else e;
```

## prints {"mode":"minify"}: code

```
if(a)x();else e;
```

## prints {"mode":"copy"}: code

```
if (a) x(); else e;

```
