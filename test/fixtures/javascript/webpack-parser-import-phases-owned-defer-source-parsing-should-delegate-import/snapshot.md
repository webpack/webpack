## tokenizes: tokens

```
import[0,6] name[7,8] name[9,13] string[14,17|15,16]="x" ;[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ImportDeclaration[0,18]
    specifiers: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="a"
    source: Literal[14,17] value="x" raw="\"x\""
```

## prints {"mode":"beautify"}: code

```
import a from "x";
```

## prints {"mode":"minify"}: code

```
import a from"x";
```

## parses {"entry":"parse","options":{"sourceType":"module","importPhases":false}}: estree

```
Program[0,18](body=[ImportDeclaration[0,18](specifiers=[ImportDefaultSpecifier[7,8](local=Identifier[7,8](name="a"))] source=Literal[14,17](value="x" raw="\"x\"") attributes=[])] sourceType="module")
```
