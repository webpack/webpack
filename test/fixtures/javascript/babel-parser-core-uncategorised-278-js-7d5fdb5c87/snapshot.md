## tokenizes: tokens

```
try[0,3] {[4,5] }[6,7] catch[8,13] ([14,15] name[15,24] )[24,25] {[26,27] }[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="script"
  body: TryStatement[0,29]
    block: BlockStatement[4,7]
    handler: CatchClause[8,29]
      param: Identifier[15,24] name="arguments"
      body: BlockStatement[26,29]
```

## prints {"mode":"beautify"}: code

```
throws: Binding arguments in strict mode (1:15)
```
