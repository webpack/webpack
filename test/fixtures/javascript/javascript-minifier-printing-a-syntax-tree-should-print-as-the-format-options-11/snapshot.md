## tokenizes: tokens

```
comment[0,19|2,19|0,2]#! comment[20,27|22,25|20,22]/* name[28,29] ([29,30] )[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: ExpressionStatement[28,31]
    expression: CallExpression[28,31]
      callee: Identifier[28,29] name="x"
```

## prints {"mode":"beautify"}: code

```
#!/usr/bin/env node
x();
```

## prints {"mode":"minify","compress":{},"format":{"comments":"all"}}: code

```
#!/usr/bin/env node
/* a */x();
```

## prints {"mode":"minify","compress":{},"format":{"comments":"all","shebang":false}}: code

```
/* a */x();
```

## prints {"mode":"copy"}: code

```
#!/usr/bin/env node
/* a */ x()
```
