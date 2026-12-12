## tokenizes: tokens

```
import[0,6] name[7,13] name[14,20] name[21,25] string[26,29|27,28]="x" ;[29,30] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: ImportDeclaration[0,30] phase="source"
    specifiers: ImportDefaultSpecifier[14,20]
      local: Identifier[14,20] name="source"
    source: Literal[26,29] value="x" raw="\"x\""
```

## prints {"mode":"beautify"}: code

```
import source source from "x";
```

## prints {"mode":"minify"}: code

```
import source source from"x";
```

## prints {"mode":"copy"}: code

```
import source source from "x";

```
