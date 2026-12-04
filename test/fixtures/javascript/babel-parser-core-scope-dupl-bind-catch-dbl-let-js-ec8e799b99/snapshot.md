## tokenizes: tokens

```
name[0,3] name[4,7] ;[7,8] try[9,12] {[13,14] }[14,15] catch[16,21] ([22,23] name[23,26] )[26,27] {[28,29] }[29,30] name[31,34] name[35,38] ;[38,39] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body[0]: VariableDeclaration[0,8] kind="let"
    declarations: VariableDeclarator[4,7]
      id: Identifier[4,7] name="foo"
  body[1]: TryStatement[9,30]
    block: BlockStatement[13,15]
    handler: CatchClause[16,30]
      param: Identifier[23,26] name="foo"
      body: BlockStatement[28,30]
  body[2]: VariableDeclaration[31,39] kind="let"
    declarations: VariableDeclarator[35,38]
      id: Identifier[35,38] name="foo"
```

## parses: errors

```
warning[35,38]:var-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'foo' has already been declared (1:35)
```
