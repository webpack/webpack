## tokenizes: tokens

```
([0,1] {[1,2] name[3,8] =[9,10] ([11,12] name[12,17] )[17,18] }[19,20] )[20,21] =>[22,24] ([25,26] name[26,31] )[31,32] ;[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ExpressionStatement[0,33]
    expression: ArrowFunctionExpression[0,32] expression
      params: ObjectPattern[1,20]
        properties: Property[3,18] shorthand kind="init"
          key: Identifier[3,8] name="first"
          value: AssignmentPattern[3,18]
            left: Identifier[3,8] name="first"
            right: Identifier[12,17] name="value"
      body: Identifier[26,31] name="first"
```

## prints {"mode":"beautify"}: code

```
({ first = value }) => first;
```

## prints {"mode":"minify"}: code

```
({first=value})=>first;
```

## prints {"mode":"copy"}: code

```
({ first = (value) }) => (first);
```
