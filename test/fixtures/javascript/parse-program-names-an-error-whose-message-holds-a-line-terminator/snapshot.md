## tokenizes: tokens

```
export[0,6] {[7,8] name[9,10] name[11,13] string[14,20|15,19]="x\ny" ,[20,21] name[22,23] name[24,26] string[27,33|28,32]="x\ny" }[34,35] ;[35,36] var[37,40] name[41,42] ,[42,43] name[44,45] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body[0]: ExportNamedDeclaration[0,36]
    specifiers[0]: ExportSpecifier[9,20]
      local: Identifier[9,10] name="a"
      exported: Literal[14,20] value="x\ny" raw="\"x\\ny\""
    specifiers[1]: ExportSpecifier[22,33]
      local: Identifier[22,23] name="b"
      exported: Literal[27,33] value="x\ny" raw="\"x\\ny\""
  body[1]: VariableDeclaration[37,45] kind="var"
    declarations[0]: VariableDeclarator[41,42]
      id: Identifier[41,42] name="a"
    declarations[1]: VariableDeclarator[44,45]
      id: Identifier[44,45] name="b"
```

## parses: errors

```
warning[27,33]:duplicate-export
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Duplicate export 'x
y' (1:27)
```

## parses {"entry":"parseProgram","options":{"sourceType":"module"}}: tree

```
Program[0,45] sourceType="module"
  body[0]: ExportNamedDeclaration[0,36]
    specifiers[0]: ExportSpecifier[9,20]
      local: Identifier[9,10] name="a"
      exported: Literal[14,20] value="x\ny" raw="\"x\\ny\""
    specifiers[1]: ExportSpecifier[22,33]
      local: Identifier[22,23] name="b"
      exported: Literal[27,33] value="x\ny" raw="\"x\\ny\""
  body[1]: VariableDeclaration[37,45] kind="var"
    declarations[0]: VariableDeclarator[41,42]
      id: Identifier[41,42] name="a"
    declarations[1]: VariableDeclarator[44,45]
      id: Identifier[44,45] name="b"
```

## parses {"entry":"parseProgram","options":{"sourceType":"module"}}: errors

```
warning[27,33]:duplicate-export
```
