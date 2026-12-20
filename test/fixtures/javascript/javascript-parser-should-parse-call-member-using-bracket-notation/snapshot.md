## tokenizes: tokens

```
comment[0,40|2,40|0,2]// name[45,48] [[48,49] string[49,54|50,53]="abc" ][54,55] ([55,56] string[56,68|57,67]="membertest" )[68,69] ;[69,70] end=70
```

## parses: tree

```
Program[0,70] sourceType="module"
  body: ExpressionStatement[45,70]
    expression: CallExpression[45,69]
      callee: MemberExpression[45,55] computed
        object: Identifier[45,48] name="cde"
        property: Literal[49,54] value="abc" raw="\"abc\""
      arguments: Literal[56,68] value="membertest" raw="\"membertest\""
```

## prints {"mode":"beautify"}: code

```
cde["abc"]("membertest");
```

## prints {"mode":"copy"}: code

```
// eslint-disable-next-line dot-notation
				cde["abc"]("membertest");
```
