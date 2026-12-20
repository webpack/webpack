## tokenizes: tokens

```
import[0,6] name[7,8] name[9,13] string[14,17|15,16]="x" with[18,22] {[23,24] }[24,25] ;[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ImportDeclaration[0,26]
    specifiers: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="x"
    source: Literal[14,17] value="x" raw="\"x\""
```

## prints {"mode":"beautify"}: code

```
import x from "x";
```

## prints {"mode":"minify"}: code

```
import x from"x";
```

## prints {"mode":"copy"}: code

```
import x from "x" with {};
```
