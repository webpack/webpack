## tokenizes: tokens

```
try[0,3] {[4,5] }[5,6] catch[7,12] ([13,14] name[14,15] )[15,16] {[17,18] var[19,22] name[23,24] ;[24,25] }[26,27] try[28,31] {[32,33] }[33,34] catch[35,40] ([41,42] {[42,43] name[44,45] }[46,47] )[47,48] {[49,50] var[51,54] name[55,56] ;[56,57] }[58,59] end=60
```

## parses: tree

```
Program[0,60] sourceType="module"
  body[0]: TryStatement[0,27]
    block: BlockStatement[4,6]
    handler: CatchClause[7,27]
      param: Identifier[14,15] name="e"
      body: BlockStatement[17,27]
        body: VariableDeclaration[19,25] kind="var"
          declarations: VariableDeclarator[23,24]
            id: Identifier[23,24] name="e"
  body[1]: TryStatement[28,59]
    block: BlockStatement[32,34]
    handler: CatchClause[35,59]
      param: ObjectPattern[42,47]
        properties: Property[44,45] shorthand kind="init"
          key: Identifier[44,45] name="f"
          value: Identifier[44,45] name="f"
      body: BlockStatement[49,59]
        body: VariableDeclaration[51,57] kind="var"
          declarations: VariableDeclarator[55,56]
            id: Identifier[55,56] name="f"
```

## parses: errors

```
warning[55,56]:var-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'f' has already been declared (2:27)
```
