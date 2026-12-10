## tokenizes: tokens

```
comment[0,19|2,19|0,2]#! import[20,26] string[27,32|28,31]="./a" ;[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ImportDeclaration[20,33]
    source: Literal[27,32] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
#!/usr/bin/env node
import "./a";
```

## prints {"mode":"minify"}: code

```
#!/usr/bin/env node
import"./a";
```
