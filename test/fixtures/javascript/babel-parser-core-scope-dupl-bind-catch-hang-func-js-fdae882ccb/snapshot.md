## tokenizes: tokens

```
try[0,3] {[4,5] }[6,7] catch[8,13] ([14,15] name[15,18] )[18,19] {[20,21] if[24,26] ([27,28] num[28,29] )[29,30] function[31,39] name[40,43] ([43,44] )[44,45] {[46,47] }[47,48] }[49,50] end=51
```

## parses: tree

```
Program[0,51] sourceType="script"
  body: TryStatement[0,50]
    block: BlockStatement[4,7]
    handler: CatchClause[8,50]
      param: Identifier[15,18] name="foo"
      body: BlockStatement[20,50]
        body: IfStatement[24,48]
          test: Literal[28,29] value=1 raw="1"
          consequent: FunctionDeclaration[31,48]
            id: Identifier[40,43] name="foo"
            body: BlockStatement[46,48]
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (3:9)
```
