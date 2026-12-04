## tokenizes: tokens

```
try[0,3] {[4,5] }[6,7] catch[8,13] ([14,15] {[15,16] name[17,18] :[18,19] name[20,23] ,[23,24] name[25,26] :[26,27] {[28,29] name[30,31] :[31,32] [[33,34] name[34,37] ][37,38] }[39,40] }[41,42] )[42,43] {[44,45] }[46,47] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body: TryStatement[0,47]
    block: BlockStatement[4,7]
    handler: CatchClause[8,47]
      param: ObjectPattern[15,42]
        properties[0]: Property[17,23] kind="init"
          key: Identifier[17,18] name="a"
          value: Identifier[20,23] name="foo"
        properties[1]: Property[25,40] kind="init"
          key: Identifier[25,26] name="b"
          value: ObjectPattern[28,40]
            properties: Property[30,38] kind="init"
              key: Identifier[30,31] name="c"
              value: ArrayPattern[33,38]
                elements: Identifier[34,37] name="foo"
      body: BlockStatement[44,47]
```

## parses: errors

```
warning[34,37]:var-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'foo' has already been declared (2:28)
```
