## tokenizes: tokens

```
typeof[0,6] name[7,8] ==/!=/===/!==[8,10] string[10,21|11,20]="undefined" ||[21,23] name[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ExpressionStatement[0,24]
    expression: LogicalExpression[0,24] operator="||"
      left: BinaryExpression[0,21] operator="=="
        left: UnaryExpression[0,8] prefix operator="typeof"
          argument: Identifier[7,8] name="x"
        right: Literal[10,21] value="undefined" raw="\"undefined\""
      right: Identifier[23,24] name="x"
```

## prints {"mode":"beautify"}: code

```
typeof x == "undefined" || x;
```

## prints {"mode":"minify"}: code

```
typeof x=="undefined"||x;
```

## prints {"mode":"copy"}: code

```
typeof x=="undefined"||x
```
