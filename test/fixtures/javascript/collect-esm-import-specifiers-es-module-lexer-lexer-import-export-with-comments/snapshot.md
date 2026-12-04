## tokenizes: tokens

```
import[8,14] comment[14,23|16,21|14,16]/* string[24,27|25,26]="a" ;[27,28] import[36,42] comment[43,52|45,50|43,45]/* string[53,56|54,55]="b" ;[56,57] export[65,71] var[72,75] name[76,77] comment[79,85|81,83|79,81]/* export[92,98] {[99,100] name[109,110] ,[110,111] comment[120,125|122,125|120,122]// comment[134,141|136,139|134,136]/* name[142,143] }[150,151] ;[151,152] end=157
```

## parses: tree

```
Program[0,157] sourceType="module"
  body[0]: ImportDeclaration[8,28]
    source: Literal[24,27] value="a" raw="'a'"
  body[1]: ImportDeclaration[36,57]
    source: Literal[53,56] value="b" raw="'b'"
  body[2]: ExportNamedDeclaration[65,77]
    declaration: VariableDeclaration[72,77] kind="var"
      declarations: VariableDeclarator[76,77]
        id: Identifier[76,77] name="z"
  body[3]: ExportNamedDeclaration[92,152]
    specifiers[0]: ExportSpecifier[109,110]
      local: Identifier[109,110] name="a"
      exported: Identifier[109,110] name="a"
    specifiers[1]: ExportSpecifier[142,143]
      local: Identifier[142,143] name="d"
      exported: Identifier[142,143] name="d"
```

## parses: errors

```
warning[109,110]:module-export-undefined warning[142,143]:module-export-undefined
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Export 'a' is not defined (9:8)
```
