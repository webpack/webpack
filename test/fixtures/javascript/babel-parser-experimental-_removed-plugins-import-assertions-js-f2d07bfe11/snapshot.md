## tokenizes: tokens

```
import[0,6] string[7,10|8,9]="x" name[11,17] {[18,19] }[19,20] ;[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ImportDeclaration[0,21]
    source: Literal[7,10] value="x" raw="\"x\""
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
import"x";
```
