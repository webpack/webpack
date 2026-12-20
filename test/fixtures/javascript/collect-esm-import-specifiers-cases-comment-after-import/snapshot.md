## tokenizes: tokens

```
import[0,6] comment[7,14|9,12|7,9]/* name[15,16] name[17,21] string[22,27|23,26]="./a" ;[27,28] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: ImportDeclaration[0,28]
    specifiers: ImportDefaultSpecifier[15,16]
      local: Identifier[15,16] name="a"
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
import /* c */ a from "./a";
```
