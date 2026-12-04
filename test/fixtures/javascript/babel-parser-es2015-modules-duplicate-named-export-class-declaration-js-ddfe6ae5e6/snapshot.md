## tokenizes: tokens

```
export[0,6] {[7,8] name[9,12] }[13,14] ;[14,15] export[16,22] class[23,28] name[29,32] {[33,34] }[34,35] ;[35,36] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body[0]: ExportNamedDeclaration[0,15]
    specifiers: ExportSpecifier[9,12]
      local: Identifier[9,12] name="Foo"
      exported: Identifier[9,12] name="Foo"
  body[1]: ExportNamedDeclaration[16,35]
    declaration: ClassDeclaration[23,35]
      id: Identifier[29,32] name="Foo"
      body: ClassBody[33,35]
  body[2]: EmptyStatement[35,36]
```

## parses: errors

```
warning[29,32]:duplicate-export
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Duplicate export 'Foo' (2:13)
```
