## tokenizes: tokens

```
import[0,6] name[7,8] ,[8,9] {[10,11] name[13,14] }[15,16] name[17,21] string[22,27|23,26]="./a" ;[27,28] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: ImportDeclaration[0,28]
    specifiers[0]: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="a"
    specifiers[1]: ImportSpecifier[13,14]
      imported: Identifier[13,14] name="b"
      local: Identifier[13,14] name="b"
    source: Literal[22,27] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
import a, { b } from "./a";
```

## prints {"mode":"minify"}: code

```
import a,{b}from"./a";
```

## prints {"mode":"copy"}: code

```
import a, {
	b
} from "./a";
```
