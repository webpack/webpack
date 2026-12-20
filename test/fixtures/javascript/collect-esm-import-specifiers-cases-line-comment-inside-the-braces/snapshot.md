## tokenizes: tokens

```
import[0,6] {[7,8] name[10,11] ,[11,12] comment[13,17|15,17|13,15]// name[19,20] }[21,22] name[23,27] string[28,33|29,32]="./a" ;[33,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: ImportDeclaration[0,34]
    specifiers[0]: ImportSpecifier[10,11]
      imported: Identifier[10,11] name="a"
      local: Identifier[10,11] name="a"
    specifiers[1]: ImportSpecifier[19,20]
      imported: Identifier[19,20] name="b"
      local: Identifier[19,20] name="b"
    source: Literal[28,33] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
import { a, b } from "./a";
```

## prints {"mode":"minify"}: code

```
import{a,b}from"./a";
```

## prints {"mode":"copy"}: code

```
import {
	a, // c
	b
} from "./a";
```
