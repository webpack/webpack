## tokenizes: tokens

```
import[0,6] {[7,8] name[9,10] name[11,13] comment[13,18|15,16|13,15]/* name[18,19] }[20,21] name[22,26] string[27,32|28,31]="./x" ;[32,33] export[34,40] {[41,42] name[43,44] }[45,46] ;[46,47] export[48,54] {[55,56] name[57,58] }[59,60] ;[60,61] end=61
```

## parses: tree

```
Program[0,61] sourceType="module"
  body[0]: ImportDeclaration[0,33]
    specifiers: ImportSpecifier[9,19]
      imported: Identifier[9,10] name="a"
      local: Identifier[18,19] name="b"
    source: Literal[27,32] value="./x" raw="'./x'"
  body[1]: ExportNamedDeclaration[34,47]
    specifiers: ExportSpecifier[43,44]
      local: Identifier[43,44] name="b"
      exported: Identifier[43,44] name="b"
  body[2]: ExportNamedDeclaration[48,61]
    specifiers: ExportSpecifier[57,58]
      local: Identifier[57,58] name="a"
      exported: Identifier[57,58] name="a"
```

## parses: errors

```
warning[57,58]:module-export-undefined
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Export 'a' is not defined (1:57)
```
