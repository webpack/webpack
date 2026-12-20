## tokenizes: tokens

```
import[0,6] {[7,8] name[9,10] ,[10,11] comment[12,19|14,17|12,14]/* name[20,21] }[22,23] name[24,28] string[29,34|30,33]="./a" ;[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: ImportDeclaration[0,35]
    specifiers[0]: ImportSpecifier[9,10]
      imported: Identifier[9,10] name="a"
      local: Identifier[9,10] name="a"
    specifiers[1]: ImportSpecifier[20,21]
      imported: Identifier[20,21] name="c"
      local: Identifier[20,21] name="c"
    source: Literal[29,34] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
import { a, c } from "./a";
```

## prints {"mode":"minify"}: code

```
import{a,c}from"./a";
```

## prints {"mode":"copy"}: code

```
import { a, /* b */ c } from "./a";
```
