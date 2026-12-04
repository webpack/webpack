## tokenizes: tokens

```
export[0,6] {[7,8] name[9,12] }[13,14] ;[14,15] export[16,22] function[23,31] name[32,35] ([35,36] )[36,37] {[38,39] }[39,40] ;[40,41] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body[0]: ExportNamedDeclaration[0,15]
    specifiers: ExportSpecifier[9,12]
      local: Identifier[9,12] name="foo"
      exported: Identifier[9,12] name="foo"
  body[1]: ExportNamedDeclaration[16,40]
    declaration: FunctionDeclaration[23,40]
      id: Identifier[32,35] name="foo"
      body: BlockStatement[38,40]
  body[2]: EmptyStatement[40,41]
```

## parses: errors

```
warning[32,35]:duplicate-export
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Duplicate export 'foo' (2:16)
```
