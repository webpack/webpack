## tokenizes: tokens

```
import[0,6] name[7,8] name[9,13] string[14,19|15,18]="mod" ;[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ImportDeclaration[0,20]
    specifiers: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="v"
    source: Literal[14,19] value="mod" raw="\"mod\""
```

## prints {"mode":"beautify"}: code

```
import v from "mod";
```

## prints {"mode":"minify"}: code

```
import v from"mod";
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    v [7,8]
```
