## tokenizes: tokens

```
export[0,6] {[7,8] name[9,10] name[11,13] string[14,17|15,16]="x" ,[17,18] name[19,20] name[21,23] string[24,27|25,26]="x" }[28,29] ;[29,30] var[31,34] name[35,36] ,[36,37] name[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body[0]: ExportNamedDeclaration[0,30]
    specifiers[0]: ExportSpecifier[9,17]
      local: Identifier[9,10] name="a"
      exported: Literal[14,17] value="x" raw="\"x\""
    specifiers[1]: ExportSpecifier[19,27]
      local: Identifier[19,20] name="b"
      exported: Literal[24,27] value="x" raw="\"x\""
  body[1]: VariableDeclaration[31,39] kind="var"
    declarations[0]: VariableDeclarator[35,36]
      id: Identifier[35,36] name="a"
    declarations[1]: VariableDeclarator[38,39]
      id: Identifier[38,39] name="b"
```

## parses: errors

```
warning[24,27]:duplicate-export
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Duplicate export 'x' (1:24)
```

## parses {"entry":"parseProgram","options":{}}: tree

```
Program[0,39] sourceType="module"
  body[0]: ExportNamedDeclaration[0,30]
    specifiers[0]: ExportSpecifier[9,17]
      local: Identifier[9,10] name="a"
      exported: Literal[14,17] value="x" raw="\"x\""
    specifiers[1]: ExportSpecifier[19,27]
      local: Identifier[19,20] name="b"
      exported: Literal[24,27] value="x" raw="\"x\""
  body[1]: VariableDeclaration[31,39] kind="var"
    declarations[0]: VariableDeclarator[35,36]
      id: Identifier[35,36] name="a"
    declarations[1]: VariableDeclarator[38,39]
      id: Identifier[38,39] name="b"
```

## parses {"entry":"parseProgram","options":{}}: errors

```
warning[24,27]:duplicate-export
```
