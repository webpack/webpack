## tokenizes: tokens

```
import[0,6] name[7,12] name[13,17] string[18,21|19,20]="x" ;[21,22] import[23,29] name[30,36] ,[36,37] {[38,39] name[40,41] }[42,43] name[44,48] string[49,52|50,51]="y" ;[52,53] end=53
```

## parses: tree

```
Program[0,53] sourceType="module"
  body[0]: ImportDeclaration[0,22]
    specifiers: ImportDefaultSpecifier[7,12]
      local: Identifier[7,12] name="defer"
    source: Literal[18,21] value="x" raw="\"x\""
  body[1]: ImportDeclaration[23,53]
    specifiers[0]: ImportDefaultSpecifier[30,36]
      local: Identifier[30,36] name="source"
    specifiers[1]: ImportSpecifier[40,41]
      imported: Identifier[40,41] name="a"
      local: Identifier[40,41] name="a"
    source: Literal[49,52] value="y" raw="\"y\""
```

## prints {"mode":"beautify"}: code

```
import defer from "x";
import source, { a } from "y";
```

## prints {"mode":"minify"}: code

```
import defer from"x";import source,{a}from"y";
```
