## tokenizes: tokens

```
delim[0,1] ident[1,5] comma[5,6] delim[6,7] ident[7,11] left-curly-bracket[11,12] ident[12,18] colon[18,19] number[19,20]integer right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[11,21]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,5] value="gone"
    prelude[2]: Comma[5,6] value=","
    prelude[3]: Delim[6,7] value="."
    prelude[4]: Ident[7,11] value="kept"
    declarations: Declaration[12,20] name="margin" name[12,18] value[19,20]
      value: Number[19,20] value=0 integer value[19,20]
```

## prints {"mode":"beautify"}: code

```
.gone,
.kept {
  margin: 0;
}

```

## prints {"mode":"minify"}: code

```
.gone,.kept{margin:0}
```

## prints {"mode":"minify","unusedSymbols":["gone"]}: code

```
.kept{margin:0}
```

## prints {"mode":"copy"}: code

```
.gone,.kept{margin:0}
```
