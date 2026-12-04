## tokenizes: tokens

```
try[0,3] {[4,5] }[6,7] catch[8,13] ([14,15] {[15,16] name[17,20] }[21,22] )[22,23] {[24,25] var[28,31] name[32,35] ;[35,36] }[37,38] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: TryStatement[0,38]
    block: BlockStatement[4,7]
    handler: CatchClause[8,38]
      param: ObjectPattern[15,22]
        properties: Property[17,20] shorthand kind="init"
          key: Identifier[17,20] name="foo"
          value: Identifier[17,20] name="foo"
      body: BlockStatement[24,38]
        body: VariableDeclaration[28,36] kind="var"
          declarations: VariableDeclarator[32,35]
            id: Identifier[32,35] name="foo"
```

## parses: errors

```
warning[32,35]:var-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'foo' has already been declared (3:6)
```
