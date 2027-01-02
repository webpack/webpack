## tokenizes: tokens

```
num[0,1] ==/!=/===/!==[1,3] name[3,6] end=7
```

## parses: tree

```
Program[0,7] sourceType="script"
  body: ExpressionStatement[0,6]
    expression: BinaryExpression[0,6] operator="=="
      left: Literal[0,1] value=1 raw="1"
      right: Identifier[3,6] name="let"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'let' is reserved (1:3)
```

## prints {"mode":"minify","compress":{},"mangle":{},"sourceType":"script"}: code

```
let==1;
```
