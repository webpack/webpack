## tokenizes: tokens

```
import[0,6] name[7,12] name[13,17] string[18,23|19,22]="./a" ;[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ImportDeclaration[0,24]
    specifiers: ImportDefaultSpecifier[7,12]
      local: Identifier[7,12] name="defer"
    source: Literal[18,23] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
import defer from "./a";
```

## prints {"mode":"minify"}: code

```
import defer from"./a";
```
