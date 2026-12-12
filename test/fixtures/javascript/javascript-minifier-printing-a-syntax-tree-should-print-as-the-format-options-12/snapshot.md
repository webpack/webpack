## tokenizes: tokens

```
comment[0,19|2,19|0,2]#! name[20,23] ([23,24] )[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ExpressionStatement[20,25]
    expression: CallExpression[20,25]
      callee: Identifier[20,23] name="foo"
```

## prints {"mode":"beautify"}: code

```
#!/usr/bin/env node
foo();
```

## prints {"mode":"copy"}: code

```
#!/usr/bin/env node
foo()
```
