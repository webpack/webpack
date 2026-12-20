## tokenizes: tokens

```
typeof[0,6] name[7,8] ==/!=/===/!==[8,11] string[11,22|12,21]="undefined" ||[22,24] name[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ExpressionStatement[0,25]
    expression: LogicalExpression[0,25] operator="||"
      left: BinaryExpression[0,22] operator="!=="
        left: UnaryExpression[0,8] prefix operator="typeof"
          argument: Identifier[7,8] name="x"
        right: Literal[11,22] value="undefined" raw="\"undefined\""
      right: Identifier[24,25] name="x"
```

## prints {"mode":"beautify"}: code

```
typeof x !== "undefined" || x;
```

## prints {"mode":"minify"}: code

```
typeof x!=="undefined"||x;
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
typeof x<"u"||x;
```

## prints {"mode":"copy"}: code

```
typeof x!=="undefined"||x
```
