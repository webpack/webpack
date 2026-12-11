## tokenizes: tokens

```
comment[0,40|2,40|0,2]// name[45,48] .[48,49] name[49,52] [[52,53] string[53,58|54,57]="abc" ][58,59] ([59,60] string[60,67|61,66]="inner" )[67,68] ;[68,69] end=69
```

## parses: tree

```
Program[0,69] sourceType="module"
  body: ExpressionStatement[45,69]
    expression: CallExpression[45,68]
      callee: MemberExpression[45,59] computed
        object: MemberExpression[45,52]
          object: Identifier[45,48] name="cde"
          property: Identifier[49,52] name="ddd"
        property: Literal[53,58] value="abc" raw="\"abc\""
      arguments: Literal[60,67] value="inner" raw="\"inner\""
```

## prints {"mode":"beautify"}: code

```
cde.ddd["abc"]("inner");
```

## prints {"mode":"copy"}: code

```
// eslint-disable-next-line dot-notation
				cde.ddd["abc"]("inner");
```
