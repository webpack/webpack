## tokenizes: tokens

```
try[0,3] {[4,5] }[6,7] catch[8,13] ([14,15] name[15,18] )[18,19] {[20,21] name[24,27] name[28,31] ;[31,32] }[33,34] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: TryStatement[0,34]
    block: BlockStatement[4,7]
    handler: CatchClause[8,34]
      param: Identifier[15,18] name="foo"
      body: BlockStatement[20,34]
        body: VariableDeclaration[24,32] kind="let"
          declarations: VariableDeclarator[28,31]
            id: Identifier[28,31] name="foo"
```

## parses: errors

```
warning[28,31]:var-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'foo' has already been declared (3:6)
```
