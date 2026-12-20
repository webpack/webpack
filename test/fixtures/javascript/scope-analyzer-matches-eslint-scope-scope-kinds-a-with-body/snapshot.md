## tokenizes: tokens

```
with[0,4] ([5,6] name[6,9] )[9,10] {[11,12] name[13,14] ;[14,15] }[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="script"
  body: WithStatement[0,17]
    object: Identifier[6,9] name="obj"
    body: BlockStatement[11,17]
      body: ExpressionStatement[13,15]
        expression: Identifier[13,14] name="a"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (1:0)
```
