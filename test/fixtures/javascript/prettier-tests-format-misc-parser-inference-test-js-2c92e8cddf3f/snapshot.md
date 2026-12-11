## tokenizes: tokens

```
name[0,3] ([3,4] string[22,27|23,26]="bar" )[27,28] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: ExpressionStatement[0,28]
    expression: CallExpression[0,28]
      callee: Identifier[0,3] name="foo"
      arguments: Literal[22,27] value="bar" raw="'bar'"
```

## prints {"mode":"beautify"}: code

```
foo("bar");
```

## prints {"mode":"copy"}: code

```
foo(
                 'bar')

```
