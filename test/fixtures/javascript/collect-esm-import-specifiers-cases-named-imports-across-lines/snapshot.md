## tokenizes: tokens

```
import[0,6] {[7,8] name[10,11] ,[11,12] name[14,15] name[16,18] name[19,20] ,[20,21] }[22,23] name[24,28] string[29,34|30,33]="./a" ;[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: ImportDeclaration[0,35]
    specifiers[0]: ImportSpecifier[10,11]
      imported: Identifier[10,11] name="a"
      local: Identifier[10,11] name="a"
    specifiers[1]: ImportSpecifier[14,20]
      imported: Identifier[14,15] name="b"
      local: Identifier[19,20] name="c"
    source: Literal[29,34] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
import { a, b as c } from "./a";
```

## prints {"mode":"minify"}: code

```
import{a,b as c}from"./a";
```

## prints {"mode":"copy"}: code

```
import {
	a,
	b as c,
} from "./a";
```
