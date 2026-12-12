## tokenizes: tokens

```
([0,1] comment[4,22|6,22|4,6]// [[23,24] ][24,25] )[26,27] .[27,28] name[28,35] ([35,36] )[36,37] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body: ExpressionStatement[0,37]
    expression: CallExpression[0,37]
      callee: MemberExpression[0,35]
        object: ArrayExpression[23,25]
        property: Identifier[28,35] name="forEach"
```

## prints {"mode":"beautify"}: code

```
[].forEach();
```

## prints {"mode":"copy"}: code

```
(
  // prettier-ignore
[]
).forEach()

```
