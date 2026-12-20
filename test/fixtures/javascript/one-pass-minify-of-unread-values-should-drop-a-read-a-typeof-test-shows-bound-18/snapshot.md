## tokenizes: tokens

```
typeof[0,6] name[7,8] +/-[8,9] string[9,12|10,11]="u" &&[12,14] name[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: LogicalExpression[0,15] operator="&&"
      left: BinaryExpression[0,12] operator="+"
        left: UnaryExpression[0,8] prefix operator="typeof"
          argument: Identifier[7,8] name="x"
        right: Literal[9,12] value="u" raw="\"u\""
      right: Identifier[14,15] name="x"
```

## prints {"mode":"beautify"}: code

```
typeof x + "u" && x;
```

## prints {"mode":"minify"}: code

```
typeof x+"u"&&x;
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
x;
```

## prints {"mode":"copy"}: code

```
typeof x+"u"&&x
```
