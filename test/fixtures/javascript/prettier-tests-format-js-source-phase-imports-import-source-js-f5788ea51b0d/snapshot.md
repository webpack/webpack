## tokenizes: tokens

```
import[0,6] name[7,13] name[14,15] name[16,20] string[21,24|22,23]="x" ;[24,25] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ImportDeclaration[0,25] phase="source"
    specifiers: ImportDefaultSpecifier[14,15]
      local: Identifier[14,15] name="x"
    source: Literal[21,24] value="x" raw="\"x\""
```

## prints {"mode":"beautify"}: code

```
import source x from "x";
```

## prints {"mode":"minify"}: code

```
import source x from"x";
```

## prints {"mode":"copy"}: code

```
import source x from "x";

```
