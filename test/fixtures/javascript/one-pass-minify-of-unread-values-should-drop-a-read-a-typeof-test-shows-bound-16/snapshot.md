## tokenizes: tokens

```
typeof[0,6] name[7,8] ==/!=/===/!==[8,11] string[11,22|12,21]="undefined" &&[22,24] name[24,25] .[25,26] name[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ExpressionStatement[0,27]
    expression: LogicalExpression[0,27] operator="&&"
      left: BinaryExpression[0,22] operator="!=="
        left: UnaryExpression[0,8] prefix operator="typeof"
          argument: Identifier[7,8] name="x"
        right: Literal[11,22] value="undefined" raw="\"undefined\""
      right: MemberExpression[24,27]
        object: Identifier[24,25] name="x"
        property: Identifier[26,27] name="y"
```

## prints {"mode":"beautify"}: code

```
typeof x !== "undefined" && x.y;
```

## prints {"mode":"minify"}: code

```
typeof x!=="undefined"&&x.y;
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
typeof x<"u"&&x.y;
```

## prints {"mode":"copy"}: code

```
typeof x!=="undefined"&&x.y
```
