## tokenizes: tokens

```
comment[0,38|2,38|0,2]#! import[39,45] string[46,51|47,50]="./a" ;[51,52] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body: ImportDeclaration[39,52]
    source: Literal[46,51] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
#!/usr/bin/env node // import "./nope"
import "./a";
```

## prints {"mode":"minify"}: code

```
#!/usr/bin/env node // import "./nope"
import"./a";
```
