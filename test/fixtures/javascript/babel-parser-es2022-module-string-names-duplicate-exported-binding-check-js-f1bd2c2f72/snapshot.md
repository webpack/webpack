## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] num[12,14] ,[14,15] name[16,19] =[20,21] num[22,24] ;[24,25] export[26,32] {[33,34] name[35,38] ,[38,39] name[40,43] name[44,46] string[47,52|48,51]="foo" }[53,54] end=55
```

## parses: tree

```
Program[0,55] sourceType="module"
  body[0]: VariableDeclaration[0,25] kind="const"
    declarations[0]: VariableDeclarator[6,14]
      id: Identifier[6,9] name="foo"
      init: Literal[12,14] value=42 raw="42"
    declarations[1]: VariableDeclarator[16,24]
      id: Identifier[16,19] name="bar"
      init: Literal[22,24] value=42 raw="42"
  body[1]: ExportNamedDeclaration[26,54]
    specifiers[0]: ExportSpecifier[35,38]
      local: Identifier[35,38] name="foo"
      exported: Identifier[35,38] name="foo"
    specifiers[1]: ExportSpecifier[40,52]
      local: Identifier[40,43] name="bar"
      exported: Literal[47,52] value="foo" raw="\"foo\""
```

## parses: errors

```
warning[47,52]:duplicate-export
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Duplicate export 'foo' (2:21)
```
