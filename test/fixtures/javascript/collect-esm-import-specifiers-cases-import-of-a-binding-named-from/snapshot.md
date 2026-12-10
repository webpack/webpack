## tokenizes: tokens

```
import[0,6] {[7,8] name[9,13] }[14,15] name[16,20] string[21,26|22,25]="./a" ;[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ImportDeclaration[0,27]
    specifiers: ImportSpecifier[9,13]
      imported: Identifier[9,13] name="from"
      local: Identifier[9,13] name="from"
    source: Literal[21,26] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
import { from } from "./a";
```

## prints {"mode":"minify"}: code

```
import{from}from"./a";
```
