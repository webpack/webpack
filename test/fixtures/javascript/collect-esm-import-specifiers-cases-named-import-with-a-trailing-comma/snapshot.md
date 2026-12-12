## tokenizes: tokens

```
import[0,6] {[7,8] name[9,10] ,[10,11] }[12,13] name[14,18] string[19,24|20,23]="./a" ;[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ImportDeclaration[0,25]
    specifiers: ImportSpecifier[9,10]
      imported: Identifier[9,10] name="a"
      local: Identifier[9,10] name="a"
    source: Literal[19,24] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
import { a } from "./a";
```

## prints {"mode":"minify"}: code

```
import{a}from"./a";
```

## prints {"mode":"copy"}: code

```
import { a, } from "./a";
```
