## tokenizes: tokens

```
comment[0,43|2,43|0,2]// new[48,51] name[52,55] ([55,56] string[56,68|57,67]="membertest" )[68,69] ;[69,70] end=70
```

## parses: tree

```
Program[0,70] sourceType="module"
  body: ExpressionStatement[48,70]
    expression: NewExpression[48,69]
      callee: Identifier[52,55] name="xyz"
      arguments: Literal[56,68] value="membertest" raw="\"membertest\""
```

## prints {"mode":"beautify"}: code

```
new xyz("membertest");
```

## prints {"mode":"copy"}: code

```
// eslint-disable-next-line new-cap, no-new
				new xyz("membertest");
```
