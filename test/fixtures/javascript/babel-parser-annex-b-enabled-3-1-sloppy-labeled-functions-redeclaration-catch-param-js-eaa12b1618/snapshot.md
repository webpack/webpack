## tokenizes: tokens

```
try[0,3] {[4,5] }[5,6] catch[7,12] ([13,14] name[14,15] )[15,16] {[17,18] name[19,20] :[20,21] function[22,30] name[31,32] ([32,33] )[33,34] {[35,36] }[36,37] }[38,39] end=40
```

## parses: tree

```
Program[0,40] sourceType="script"
  body: TryStatement[0,39]
    block: BlockStatement[4,6]
    handler: CatchClause[7,39]
      param: Identifier[14,15] name="f"
      body: BlockStatement[17,39]
        body: LabeledStatement[19,37]
          label: Identifier[19,20] name="l"
          body: FunctionDeclaration[22,37]
            id: Identifier[31,32] name="f"
            body: BlockStatement[35,37]
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:22)
```
