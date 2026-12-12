## tokenizes: tokens

```
typeof[0,6] name[7,8] ==/!=/===/!==[8,11] string[11,22|12,21]="undefined" ?[22,23] num[23,24] :[24,25] name[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ExpressionStatement[0,26]
    expression: ConditionalExpression[0,26]
      test: BinaryExpression[0,22] operator="!=="
        left: UnaryExpression[0,8] prefix operator="typeof"
          argument: Identifier[7,8] name="x"
        right: Literal[11,22] value="undefined" raw="\"undefined\""
      consequent: Literal[23,24] value=0 raw="0"
      alternate: Identifier[25,26] name="x"
```

## prints {"mode":"beautify"}: code

```
typeof x !== "undefined" ? 0 : x;
```

## prints {"mode":"minify"}: code

```
typeof x!=="undefined"?0:x;
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
typeof x<"u"||x;
```

## prints {"mode":"copy"}: code

```
typeof x!=="undefined"?0:x
```
