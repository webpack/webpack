## tokenizes: tokens

```
import[0,6] string[6,22|7,21]="some/import.js" ;[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ImportDeclaration[0,23]
    source: Literal[6,22] value="some/import.js" raw="\"some/import.js\""
```

## prints {"mode":"beautify"}: code

```
import "some/import.js";
```

## prints {"mode":"minify"}: code

```
import"some/import.js";
```

## prints {"mode":"copy"}: code

```
import"some/import.js";
```
