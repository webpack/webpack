## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] )[5,6] regexp[7,11|8,10]=/re/ .[11,12] name[12,16] ([16,17] name[17,18] )[18,19] ;[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: IfStatement[0,20]
    test: Identifier[4,5] name="a"
    consequent: ExpressionStatement[7,20]
      expression: CallExpression[7,19]
        callee: MemberExpression[7,16]
          object: Literal[7,11] raw="/re/"
          property: Identifier[12,16] name="test"
        arguments: Identifier[17,18] name="b"
```

## prints {"mode":"beautify"}: code

```
if (a) /re/.test(b);
```

## prints {"mode":"minify"}: code

```
if(a)/re/.test(b);
```
