## tokenizes: tokens

```
try[0,3] {[4,5] }[6,7] catch[8,13] ([14,15] [[15,16] name[16,19] ,[19,20] name[21,24] ][24,25] )[25,26] {[27,28] }[29,30] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: TryStatement[0,30]
    block: BlockStatement[4,7]
    handler: CatchClause[8,30]
      param: ArrayPattern[15,25]
        elements[0]: Identifier[16,19] name="foo"
        elements[1]: Identifier[21,24] name="foo"
      body: BlockStatement[27,30]
```

## parses: errors

```
warning[21,24]:var-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'foo' has already been declared (2:15)
```
