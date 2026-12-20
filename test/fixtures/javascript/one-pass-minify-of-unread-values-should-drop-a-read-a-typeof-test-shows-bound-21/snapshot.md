## tokenizes: tokens

```
with[0,4] ([4,5] name[5,6] )[6,7] typeof[7,13] name[14,15] </>/<=/>=[15,16] string[16,19|17,18]="u" &&[19,21] name[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="script"
  body: WithStatement[0,22]
    object: Identifier[5,6] name="o"
    body: ExpressionStatement[7,22]
      expression: LogicalExpression[7,22] operator="&&"
        left: BinaryExpression[7,19] operator="<"
          left: UnaryExpression[7,15] prefix operator="typeof"
            argument: Identifier[14,15] name="x"
          right: Literal[16,19] value="u" raw="\"u\""
        right: Identifier[21,22] name="x"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (1:0)
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
with(o)typeof x<"u"&&x;
```
