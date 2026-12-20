## tokenizes: tokens

```
name[0,1] <</>>/>>>[1,3] name[4,5] </>/<=/>=[6,7] ([8,9] ([9,10] )[10,11] =>[11,13] name[13,14] )[14,15] </>/<=/>=[16,17] name[18,19] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ExpressionStatement[0,19]
    expression: BinaryExpression[0,19] operator=">"
      left: BinaryExpression[0,15] operator=">"
        left: BinaryExpression[0,5] operator="<<"
          left: Identifier[0,1] name="f"
          right: Identifier[4,5] name="T"
        right: ArrowFunctionExpression[9,14] expression
          body: Identifier[13,14] name="T"
      right: Identifier[18,19] name="T"
```

## prints {"mode":"beautify"}: code

```
f << T > (() => T) > T;
```

## prints {"mode":"minify"}: code

```
f<<T>(()=>T)>T;
```

## prints {"mode":"copy"}: code

```
f<< T > (()=>T) > T

```
