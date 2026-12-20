## tokenizes: tokens

```
import[0,6] name[7,8] comment[9,16|11,14|9,11]/* name[17,21] string[22,27|23,26]="./a" ;[27,28] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: ImportDeclaration[0,28]
    specifiers: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="a"
    source: Literal[22,27] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
import a from "./a";
```

## prints {"mode":"minify"}: code

```
import a from"./a";
```

## prints {"mode":"copy"}: code

```
import a /* c */ from "./a";
```
