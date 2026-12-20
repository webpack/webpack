## tokenizes: tokens

```
try[0,3] {[4,5] }[5,6] catch[7,12] ([13,14] name[14,19] )[19,20] {[21,22] }[22,23] end=24
```

## parses: tree

```
Program[0,24] sourceType="script"
  body: TryStatement[0,23]
    block: BlockStatement[4,6]
    handler: CatchClause[7,23]
      param: Identifier[14,19] name="yield"
      body: BlockStatement[21,23]
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'yield' is reserved (1:14)
```
