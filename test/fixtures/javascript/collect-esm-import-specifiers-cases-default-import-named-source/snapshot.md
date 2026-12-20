## tokenizes: tokens

```
import[0,6] name[7,13] name[14,18] string[19,24|20,23]="./a" ;[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ImportDeclaration[0,25]
    specifiers: ImportDefaultSpecifier[7,13]
      local: Identifier[7,13] name="source"
    source: Literal[19,24] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
import source from "./a";
```

## prints {"mode":"minify"}: code

```
import source from"./a";
```
