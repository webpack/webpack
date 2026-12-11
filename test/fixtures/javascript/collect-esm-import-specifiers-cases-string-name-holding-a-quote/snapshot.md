## tokenizes: tokens

```
import[0,6] {[7,8] string[9,12|10,11]="'" name[13,15] name[16,17] }[18,19] name[20,24] string[25,30|26,29]="./a" ;[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: ImportDeclaration[0,31]
    specifiers: ImportSpecifier[9,17]
      imported: Literal[9,12] value="'" raw="\"'\""
      local: Identifier[16,17] name="a"
    source: Literal[25,30] value="./a" raw="'./a'"
```

## prints {"mode":"beautify"}: code

```
import { "'" as a } from "./a";
```

## prints {"mode":"minify"}: code

```
import{"'"as a}from"./a";
```

## prints {"mode":"copy"}: code

```
import { "'" as a } from './a';
```
