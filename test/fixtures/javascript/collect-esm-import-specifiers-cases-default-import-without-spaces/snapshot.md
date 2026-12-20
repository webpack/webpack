## tokenizes: tokens

```
import[0,6] name[7,8] name[9,13] string[13,18|14,17]="./a" ;[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ImportDeclaration[0,19]
    specifiers: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="a"
    source: Literal[13,18] value="./a" raw="\"./a\""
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
import a from"./a";
```
