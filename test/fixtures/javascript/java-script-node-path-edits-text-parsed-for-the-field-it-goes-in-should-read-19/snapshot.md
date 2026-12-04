## tokenizes: tokens

```
import[0,6] string[7,10|8,9]="x" ;[10,11] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ImportDeclaration[0,11]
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
