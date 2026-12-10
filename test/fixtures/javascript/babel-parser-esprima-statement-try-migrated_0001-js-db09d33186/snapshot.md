## tokenizes: tokens

```
try[0,3] {[4,5] }[6,7] catch[8,13] ([14,15] name[15,19] )[19,20] {[21,22] }[23,24] end=25
```

## parses: tree

```
Program[0,25] sourceType="script"
  body: TryStatement[0,24]
    block: BlockStatement[4,7]
    handler: CatchClause[8,24]
      param: Identifier[15,19] name="eval"
      body: BlockStatement[21,24]
```

## prints {"mode":"beautify"}: code

```
throws: Binding eval in strict mode (1:15)
```
