## tokenizes: tokens

```
import[0,6] name[7,13] name[14,18] string[19,22|20,21]="x" ;[22,23] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ImportDeclaration[0,23]
    specifiers: ImportDefaultSpecifier[7,13]
      local: Identifier[7,13] name="source"
    source: Literal[19,22] value="x" raw="\"x\""
```

## prints {"mode":"beautify"}: code

```
import source from "x";
```

## prints {"mode":"minify"}: code

```
import source from"x";
```

## prints {"mode":"copy"}: code

```
import source from "x";

```
