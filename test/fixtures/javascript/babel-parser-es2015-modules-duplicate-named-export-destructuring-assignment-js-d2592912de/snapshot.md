## tokenizes: tokens

```
export[0,6] {[7,8] name[9,12] }[13,14] ;[14,15] export[16,22] const[23,28] {[29,30] name[31,34] =[35,36] num[37,38] }[39,40] =[41,42] name[43,46] ;[46,47] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body[0]: ExportNamedDeclaration[0,15]
    specifiers: ExportSpecifier[9,12]
      local: Identifier[9,12] name="foo"
      exported: Identifier[9,12] name="foo"
  body[1]: ExportNamedDeclaration[16,47]
    declaration: VariableDeclaration[23,47] kind="const"
      declarations: VariableDeclarator[29,46]
        id: ObjectPattern[29,40]
          properties: Property[31,38] shorthand kind="init"
            key: Identifier[31,34] name="foo"
            value: AssignmentPattern[31,38]
              left: Identifier[31,34] name="foo"
              right: Literal[37,38] value=1 raw="1"
        init: Identifier[43,46] name="bar"
```

## parses: errors

```
warning[31,34]:duplicate-export
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Duplicate export 'foo' (2:15)
```
