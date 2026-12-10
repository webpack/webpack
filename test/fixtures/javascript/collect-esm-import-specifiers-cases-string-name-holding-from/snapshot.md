## tokenizes: tokens

```
import[0,6] {[7,8] string[9,15|10,14]="from" name[16,18] name[19,20] }[21,22] name[23,27] string[28,33|29,32]="./a" ;[33,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: ImportDeclaration[0,34]
    specifiers: ImportSpecifier[9,20]
      imported: Literal[9,15] value="from" raw="\"from\""
      local: Identifier[19,20] name="a"
    source: Literal[28,33] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
import { "from" as a } from "./a";
```

## prints {"mode":"minify"}: code

```
import{"from"as a}from"./a";
```
