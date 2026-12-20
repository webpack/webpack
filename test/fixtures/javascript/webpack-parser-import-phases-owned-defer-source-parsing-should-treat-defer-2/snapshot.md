## tokenizes: tokens

```
import[0,6] name[7,13] ,[13,14] {[15,16] name[17,18] }[19,20] name[21,25] string[26,29|27,28]="x" ;[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: ImportDeclaration[0,30]
    specifiers[0]: ImportDefaultSpecifier[7,13]
      local: Identifier[7,13] name="source"
    specifiers[1]: ImportSpecifier[17,18]
      imported: Identifier[17,18] name="a"
      local: Identifier[17,18] name="a"
    source: Literal[26,29] value="x" raw="\"x\""
```

## prints {"mode":"beautify"}: code

```
import source, { a } from "x";
```

## prints {"mode":"minify"}: code

```
import source,{a}from"x";
```

## parses {"entry":"parse","options":{"sourceType":"module","importPhases":true}}: estree

```
Program[0,30](body=[ImportDeclaration[0,30](specifiers=[ImportDefaultSpecifier[7,13](local=Identifier[7,13](name="source")),ImportSpecifier[17,18](imported=Identifier[17,18](name="a") local=Identifier[17,18](name="a"))] source=Literal[26,29](value="x" raw="\"x\"") attributes=[])] sourceType="module")
```
