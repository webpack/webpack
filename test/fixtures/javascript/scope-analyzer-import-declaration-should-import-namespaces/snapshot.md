## tokenizes: tokens

```
import[0,6] *[7,8] name[9,11] name[12,14] name[15,19] string[20,25|21,24]="mod" ;[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ImportDeclaration[0,26]
    specifiers: ImportNamespaceSpecifier[7,14]
      local: Identifier[12,14] name="ns"
    source: Literal[20,25] value="mod" raw="\"mod\""
```

## prints {"mode":"beautify"}: code

```
import * as ns from "mod";
```

## prints {"mode":"minify"}: code

```
import*as ns from"mod";
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    ns [12,14]
```
