## tokenizes: tokens

```
string[0,3|1,2]="u" </>/<=/>=[3,4] typeof[4,10] name[11,12] ||[12,14] name[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: LogicalExpression[0,15] operator="||"
      left: BinaryExpression[0,12] operator="<"
        left: Literal[0,3] value="u" raw="\"u\""
        right: UnaryExpression[4,12] prefix operator="typeof"
          argument: Identifier[11,12] name="x"
      right: Identifier[14,15] name="x"
```

## prints {"mode":"beautify"}: code

```
"u" < typeof x || x;
```

## prints {"mode":"minify"}: code

```
"u"<typeof x||x;
```

## prints {"mode":"copy"}: code

```
"u"<typeof x||x
```
