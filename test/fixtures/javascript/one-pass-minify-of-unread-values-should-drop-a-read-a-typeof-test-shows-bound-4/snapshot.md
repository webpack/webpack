## tokenizes: tokens

```
typeof[0,6] name[7,8] ==/!=/===/!==[8,11] string[11,19|12,18]="object" &&[19,21] name[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExpressionStatement[0,22]
    expression: LogicalExpression[0,22] operator="&&"
      left: BinaryExpression[0,19] operator="==="
        left: UnaryExpression[0,8] prefix operator="typeof"
          argument: Identifier[7,8] name="x"
        right: Literal[11,19] value="object" raw="\"object\""
      right: Identifier[21,22] name="x"
```

## prints {"mode":"beautify"}: code

```
typeof x === "object" && x;
```

## prints {"mode":"minify"}: code

```
typeof x==="object"&&x;
```

## prints {"mode":"copy"}: code

```
typeof x==="object"&&x
```
