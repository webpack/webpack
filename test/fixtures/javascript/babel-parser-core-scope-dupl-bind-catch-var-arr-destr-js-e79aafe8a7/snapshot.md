## tokenizes: tokens

```
try[0,3] {[4,5] }[6,7] catch[8,13] ([14,15] [[15,16] name[16,19] ][19,20] )[20,21] {[22,23] var[26,29] name[30,33] ;[33,34] }[35,36] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: TryStatement[0,36]
    block: BlockStatement[4,7]
    handler: CatchClause[8,36]
      param: ArrayPattern[15,20]
        elements: Identifier[16,19] name="foo"
      body: BlockStatement[22,36]
        body: VariableDeclaration[26,34] kind="var"
          declarations: VariableDeclarator[30,33]
            id: Identifier[30,33] name="foo"
```

## parses: errors

```
warning[30,33]:var-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'foo' has already been declared (3:6)
```
