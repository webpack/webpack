## tokenizes: tokens

```
import[0,6] name[7,8] name[9,13] string[14,17|15,16]="b" ;[17,18] export[19,25] {[26,27] name[28,29] name[30,32] name[33,34] }[35,36] name[37,41] string[42,45|43,44]="d" ;[45,46] export[47,53] *[54,55] name[56,60] string[61,64|62,63]="e" ;[64,65] end=66
```

## parses: tree

```
Program[0,66] sourceType="module"
  body[0]: ImportDeclaration[0,18]
    specifiers: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="a"
    source: Literal[14,17] value="b" raw="\"b\""
  body[1]: ExportNamedDeclaration[19,46]
    specifiers: ExportSpecifier[28,34]
      local: Identifier[28,29] name="a"
      exported: Identifier[33,34] name="c"
    source: Literal[42,45] value="d" raw="\"d\""
  body[2]: ExportAllDeclaration[47,65]
    source: Literal[61,64] value="e" raw="\"e\""
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
import a from"b";export{a as c}from"d";export*from"e";
```

## parses {"entry":"parseProgram","options":{"ecmaVersion":15,"sourceType":"module"},"fields":["childCount"]}: tree

```
Program[0,66] sourceType="module"
  body[0]: ImportDeclaration[0,18]
    specifiers: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="a"
    source: Literal[14,17] value="b" raw="\"b\""
  body[1]: ExportNamedDeclaration[19,46]
    specifiers: ExportSpecifier[28,34]
      local: Identifier[28,29] name="a"
      exported: Identifier[33,34] name="c"
    source: Literal[42,45] value="d" raw="\"d\""
  body[2]: ExportAllDeclaration[47,65]
    source: Literal[61,64] value="e" raw="\"e\""
```

## parses {"entry":"parseProgram","options":{"ecmaVersion":15,"sourceType":"module"},"fields":["childCount"]}: fields

```
Program[0,66] childCount=3
  ImportDeclaration[0,18] childCount=2
    ImportDefaultSpecifier[7,8] childCount=1
      Identifier[7,8] childCount=0
    Literal[14,17] childCount=0
  ExportNamedDeclaration[19,46] childCount=2
    ExportSpecifier[28,34] childCount=2
      Identifier[28,29] childCount=0
      Identifier[33,34] childCount=0
    Literal[42,45] childCount=0
  ExportAllDeclaration[47,65] childCount=1
    Literal[61,64] childCount=0
```

## parses {"options":{"ecmaVersion":15,"sourceType":"module"}}: estree

```
Program[0,66](body=[ImportDeclaration[0,18](specifiers=[ImportDefaultSpecifier[7,8](local=Identifier[7,8](name="a"))] source=Literal[14,17](value="b" raw="\"b\"")),ExportNamedDeclaration[19,46](declaration=null specifiers=[ExportSpecifier[28,34](local=Identifier[28,29](name="a") exported=Identifier[33,34](name="c"))] source=Literal[42,45](value="d" raw="\"d\"")),ExportAllDeclaration[47,65](exported=null source=Literal[61,64](value="e" raw="\"e\""))] sourceType="module")
```
