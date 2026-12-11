## tokenizes: tokens

```
import[1,7] string[8,13|9,12]="./a" ;[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ImportDeclaration[1,14]
    source: Literal[8,13] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
import "./a";
```

## prints {"mode":"minify"}: code

```
import"./a";
```

## prints {"mode":"copy"}: code

```
﻿import "./a";
```
