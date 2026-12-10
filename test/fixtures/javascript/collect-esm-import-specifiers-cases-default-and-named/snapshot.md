## tokenizes: tokens

```
import[0,6] name[7,8] ,[8,9] {[10,11] name[12,13] }[14,15] name[16,20] string[21,26|22,25]="./a" ;[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ImportDeclaration[0,27]
    specifiers[0]: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="a"
    specifiers[1]: ImportSpecifier[12,13]
      imported: Identifier[12,13] name="b"
      local: Identifier[12,13] name="b"
    source: Literal[21,26] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
import a, { b } from "./a";
```

## prints {"mode":"minify"}: code

```
import a,{b}from"./a";
```
