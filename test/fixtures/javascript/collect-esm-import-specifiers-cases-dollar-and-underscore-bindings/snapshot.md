## tokenizes: tokens

```
import[0,6] name[7,8] ,[8,9] {[10,11] name[12,14] name[15,17] name[18,20] }[21,22] name[23,27] string[28,33|29,32]="./a" ;[33,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: ImportDeclaration[0,34]
    specifiers[0]: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="$"
    specifiers[1]: ImportSpecifier[12,20]
      imported: Identifier[12,14] name="_a"
      local: Identifier[18,20] name="$b"
    source: Literal[28,33] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
import $, { _a as $b } from "./a";
```

## prints {"mode":"minify"}: code

```
import $,{_a as $b}from"./a";
```
