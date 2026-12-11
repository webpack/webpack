## tokenizes: tokens

```
name[0,7] comment[8,19|10,19|8,10]// end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: Identifier[0,7] name="require"
```

## prints {"mode":"beautify"}: code

```
require;
```

## prints {"mode":"copy"}: code

```
require // trailing
```
