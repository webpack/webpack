## tokenizes: tokens

```
comment[0,19|2,19|0,2]#! name[20,23] ([23,24] )[24,25] ;[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ExpressionStatement[20,26]
    expression: CallExpression[20,25]
      callee: Identifier[20,23] name="foo"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
#!/usr/bin/env node
foo();
```
