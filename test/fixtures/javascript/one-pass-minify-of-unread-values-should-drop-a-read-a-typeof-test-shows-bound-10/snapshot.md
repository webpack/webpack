## tokenizes: tokens

```
string[0,11|1,10]="undefined" ==/!=/===/!==[11,13] typeof[13,19] name[20,21] ?[21,22] name[22,23] :[23,24] num[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ExpressionStatement[0,25]
    expression: ConditionalExpression[0,25]
      test: BinaryExpression[0,21] operator="!="
        left: Literal[0,11] value="undefined" raw="\"undefined\""
        right: UnaryExpression[13,21] prefix operator="typeof"
          argument: Identifier[20,21] name="x"
      consequent: Identifier[22,23] name="x"
      alternate: Literal[24,25] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
"undefined" != typeof x ? x : 0;
```

## prints {"mode":"minify"}: code

```
"undefined"!=typeof x?x:0;
```

## prints {"mode":"copy"}: code

```
"undefined"!=typeof x?x:0
```
