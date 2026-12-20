## tokenizes: tokens

```
import[0,6] name[7,11] name[12,16] string[17,22|18,21]="./a" ;[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ImportDeclaration[0,23]
    specifiers: ImportDefaultSpecifier[7,11]
      local: Identifier[7,11] name="from"
    source: Literal[17,22] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
import from from "./a";
```

## prints {"mode":"minify"}: code

```
import from from"./a";
```
