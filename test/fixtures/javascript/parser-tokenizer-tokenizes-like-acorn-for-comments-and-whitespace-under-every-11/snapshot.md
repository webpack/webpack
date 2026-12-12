## tokenizes: tokens

```
comment[0,19|2,19|0,2]#! name[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExpressionStatement[20,21]
    expression: Identifier[20,21] name="a"
```

## prints {"mode":"beautify"}: code

```
#!/usr/bin/env node
a;
```

## prints {"mode":"copy"}: code

```
#!/usr/bin/env node
a
```
