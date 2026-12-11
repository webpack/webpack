## tokenizes: tokens

```
typeof[0,6] name[7,8] </>/<=/>=[8,10] string[10,13|11,12]="u" &&[13,15] name[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,16]
    expression: LogicalExpression[0,16] operator="&&"
      left: BinaryExpression[0,13] operator="<="
        left: UnaryExpression[0,8] prefix operator="typeof"
          argument: Identifier[7,8] name="x"
        right: Literal[10,13] value="u" raw="\"u\""
      right: Identifier[15,16] name="x"
```

## prints {"mode":"beautify"}: code

```
typeof x <= "u" && x;
```

## prints {"mode":"minify"}: code

```
typeof x<="u"&&x;
```

## prints {"mode":"copy"}: code

```
typeof x<="u"&&x
```
