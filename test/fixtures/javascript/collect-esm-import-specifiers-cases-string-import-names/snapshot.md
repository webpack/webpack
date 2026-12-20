## tokenizes: tokens

```
import[0,6] {[7,8] string[9,14|10,13]="a-b" name[15,17] name[18,19] }[20,21] name[22,26] string[27,32|28,31]="./a" ;[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ImportDeclaration[0,33]
    specifiers: ImportSpecifier[9,19]
      imported: Literal[9,14] value="a-b" raw="\"a-b\""
      local: Identifier[18,19] name="c"
    source: Literal[27,32] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
import { "a-b" as c } from "./a";
```

## prints {"mode":"minify"}: code

```
import{"a-b"as c}from"./a";
```
