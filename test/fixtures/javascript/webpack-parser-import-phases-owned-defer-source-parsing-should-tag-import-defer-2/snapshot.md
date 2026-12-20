## tokenizes: tokens

```
import[0,6] name[7,13] name[14,17] name[18,22] string[23,26|24,25]="x" ;[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ImportDeclaration[0,27] phase="source"
    specifiers: ImportDefaultSpecifier[14,17]
      local: Identifier[14,17] name="src"
    source: Literal[23,26] value="x" raw="\"x\""
```

## prints {"mode":"beautify"}: code

```
import source src from "x";
```

## prints {"mode":"minify"}: code

```
import source src from"x";
```

## parses {"entry":"parse","options":{"sourceType":"module","importPhases":true}}: estree

```
Program[0,27](body=[ImportDeclaration[0,27](specifiers=[ImportDefaultSpecifier[14,17](local=Identifier[14,17](name="src"))] source=Literal[23,26](value="x" raw="\"x\"") attributes=[] phase="source")] sourceType="module")
```
