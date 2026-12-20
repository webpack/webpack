## tokenizes: tokens

```
colon[0,1] ident[1,5] left-curly-bracket[5,6] ident[6,12] colon[12,13] ident[13,16] semicolon[16,17] ident[17,23] colon[23,24] ident[24,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[5,29]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,5] value="root"
    declarations[0]: Declaration[6,16] name="--gone" name[6,12] value[13,16]
      value: Ident[13,16] value="red"
    declarations[1]: Declaration[17,28] name="--kept" name[17,23] value[24,28]
      value: Ident[24,28] value="blue"
```

## prints {"mode":"beautify"}: code

```
:root {
  --gone: red;
  --kept: blue;
}

```

## prints {"mode":"minify"}: code

```
:root{--gone:red;--kept:blue}
```

## prints {"mode":"minify","unusedSymbols":["--gone"]}: code

```
:root{--kept:blue}
```

## prints {"mode":"copy"}: code

```
:root{--gone:red;--kept:blue}
```
