## tokenizes: tokens

```
export[0,6] {[7,8] }[8,9] name[10,14] string[15,18|16,17]="x" ;[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ExportNamedDeclaration[0,19]
    source: Literal[15,18] value="x" raw="\"x\""
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
export{}from"x";
```
