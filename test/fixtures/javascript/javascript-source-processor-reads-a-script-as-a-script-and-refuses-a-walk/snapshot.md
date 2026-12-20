## tokenizes: tokens

```
with[0,4] ([5,6] name[6,7] )[7,8] name[9,10] ;[10,11] end=11
```

## parses: tree

```
Program[0,11] sourceType="script"
  body: WithStatement[0,11]
    object: Identifier[6,7] name="o"
    body: ExpressionStatement[9,11]
      expression: Identifier[9,10] name="x"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (1:0)
```
