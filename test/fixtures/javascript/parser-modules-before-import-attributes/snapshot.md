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

## prints {"mode":"beautify"}: code

```
import a from "b";
export { a as c } from "d";
export * from "e";
```

## prints {"mode":"minify"}: code

```
import a from"b";export{a as c}from"d";export*from"e";
```

## parses {"entry":"parse","options":{"ecmaVersion":15,"sourceType":"module"}}: estree

```
Program[0,66](body=[ImportDeclaration[0,18](specifiers=[ImportDefaultSpecifier[7,8](local=Identifier[7,8](name="a"))] source=Literal[14,17](value="b" raw="\"b\"")),ExportNamedDeclaration[19,46](declaration=null specifiers=[ExportSpecifier[28,34](local=Identifier[28,29](name="a") exported=Identifier[33,34](name="c"))] source=Literal[42,45](value="d" raw="\"d\"")),ExportAllDeclaration[47,65](exported=null source=Literal[61,64](value="e" raw="\"e\""))] sourceType="module")
```

## prints {"mode":"copy"}: code

```
import a from "b";
export { a as c } from "d";
export * from "e";

```
