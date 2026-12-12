## tokenizes: tokens

```
string[0,3|1,2]="u" </>/<=/>=[3,5] typeof[5,11] name[12,13] ||[13,15] name[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,16]
    expression: LogicalExpression[0,16] operator="||"
      left: BinaryExpression[0,13] operator=">="
        left: Literal[0,3] value="u" raw="\"u\""
        right: UnaryExpression[5,13] prefix operator="typeof"
          argument: Identifier[12,13] name="x"
      right: Identifier[15,16] name="x"
```

## prints {"mode":"beautify"}: code

```
"u" >= typeof x || x;
```

## prints {"mode":"minify"}: code

```
"u">=typeof x||x;
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
"u">=typeof x||x;
```

## prints {"mode":"copy"}: code

```
"u">=typeof x||x
```
