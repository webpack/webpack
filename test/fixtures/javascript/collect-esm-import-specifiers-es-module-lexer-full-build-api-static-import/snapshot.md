## tokenizes: tokens

```
import[0,6] name[7,8] name[9,13] string[14,22|15,21]="./a.js" ;[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ImportDeclaration[0,23]
    specifiers: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="a"
    source: Literal[14,22] value="./a.js" raw="'./a.js'"
```

## prints {"mode":"beautify"}: code

```
import a from "./a.js";
```

## prints {"mode":"minify"}: code

```
import a from"./a.js";
```

## prints {"mode":"copy"}: code

```
import a from './a.js';
```
