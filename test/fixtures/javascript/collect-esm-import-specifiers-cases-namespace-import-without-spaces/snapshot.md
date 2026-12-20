## tokenizes: tokens

```
import[0,6] *[6,7] name[7,9] name[10,12] name[13,17] string[17,22|18,21]="./a" ;[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ImportDeclaration[0,23]
    specifiers: ImportNamespaceSpecifier[6,12]
      local: Identifier[10,12] name="ns"
    source: Literal[17,22] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
import * as ns from "./a";
```

## prints {"mode":"minify"}: code

```
import*as ns from"./a";
```

## prints {"mode":"copy"}: code

```
import*as ns from"./a";
```
