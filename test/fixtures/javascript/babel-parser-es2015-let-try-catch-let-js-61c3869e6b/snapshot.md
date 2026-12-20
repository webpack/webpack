## tokenizes: tokens

```
try[0,3] {[4,5] }[5,6] catch[7,12] ([13,14] name[14,17] )[17,18] {[19,20] }[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="script"
  body: TryStatement[0,21]
    block: BlockStatement[4,6]
    handler: CatchClause[7,21]
      param: Identifier[14,17] name="let"
      body: BlockStatement[19,21]
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'let' is reserved (1:14)
```
