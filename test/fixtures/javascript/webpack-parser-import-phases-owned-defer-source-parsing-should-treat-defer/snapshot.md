## tokenizes: tokens

```
import[0,6] name[7,12] name[13,17] string[18,21|19,20]="x" ;[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ImportDeclaration[0,22]
    specifiers: ImportDefaultSpecifier[7,12]
      local: Identifier[7,12] name="defer"
    source: Literal[18,21] value="x" raw="\"x\""
```

## prints {"mode":"beautify"}: code

```
import defer from "x";
```

## prints {"mode":"minify"}: code

```
import defer from"x";
```

## parses {"entry":"parse","options":{"sourceType":"module","importPhases":true}}: estree

```
Program[0,22](body=[ImportDeclaration[0,22](specifiers=[ImportDefaultSpecifier[7,12](local=Identifier[7,12](name="defer"))] source=Literal[18,21](value="x" raw="\"x\"") attributes=[])] sourceType="module")
```
