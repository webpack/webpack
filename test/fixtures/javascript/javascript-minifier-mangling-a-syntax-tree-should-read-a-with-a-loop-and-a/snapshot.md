## tokenizes: tokens

```
with[0,4] ([4,5] name[5,6] )[6,7] {[7,8] name[8,9] ;[9,10] var[11,14] name[15,16] }[16,17] for[17,20] ([20,21] ;[21,22] ;[22,23] )[23,24] break[24,29] ;[29,30] while[30,35] ([35,36] num[36,37] )[37,38] ;[38,39] try[39,42] {[42,43] }[43,44] catch[44,49] ([49,50] name[50,51] )[51,52] {[52,53] name[53,54] }[54,55] end=55
```

## parses: tree

```
Program[0,55] sourceType="script"
  body[0]: WithStatement[0,17]
    object: Identifier[5,6] name="o"
    body: BlockStatement[7,17]
      body[0]: ExpressionStatement[8,10]
        expression: Identifier[8,9] name="a"
      body[1]: VariableDeclaration[11,16] kind="var"
        declarations: VariableDeclarator[15,16]
          id: Identifier[15,16] name="b"
  body[1]: ForStatement[17,30]
    body: BreakStatement[24,30]
  body[2]: WhileStatement[30,39]
    test: Literal[36,37] value=0 raw="0"
    body: EmptyStatement[38,39]
  body[3]: TryStatement[39,55]
    block: BlockStatement[42,44]
    handler: CatchClause[44,55]
      param: Identifier[50,51] name="e"
      body: BlockStatement[52,55]
        body: ExpressionStatement[53,54]
          expression: Identifier[53,54] name="e"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (1:0)
```
