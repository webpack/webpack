## tokenizes: tokens

```
import[0,6] string[7,12|8,11]="./a" ;[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ImportDeclaration[0,13]
    source: Literal[7,12] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
import "./a";
```

## prints {"mode":"minify"}: code

```
import"./a";
```
