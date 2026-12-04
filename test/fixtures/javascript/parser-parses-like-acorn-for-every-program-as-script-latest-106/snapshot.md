## tokenizes: tokens

```
try[0,3] {[4,5] }[5,6] catch[7,12] ([13,14] [[14,15] name[15,16] ][16,17] )[17,18] {[19,20] var[21,24] name[25,26] ;[26,27] }[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: TryStatement[0,29]
    block: BlockStatement[4,6]
    handler: CatchClause[7,29]
      param: ArrayPattern[14,17]
        elements: Identifier[15,16] name="e"
      body: BlockStatement[19,29]
        body: VariableDeclaration[21,27] kind="var"
          declarations: VariableDeclarator[25,26]
            id: Identifier[25,26] name="e"
```

## parses: errors

```
warning[25,26]:var-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'e' has already been declared (1:25)
```
