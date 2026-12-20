## tokenizes: tokens

```
ident[0,6] colon[6,7] ident[7,26] whitespace[26,27] left-curly-bracket[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[27,29]
    prelude[0]: Ident[0,6] value="shadow"
    prelude[1]: Colon[6,7] value=":"
    prelude[2]: Ident[7,26] value="fullscreen-ancestor"
    prelude[3]: Whitespace[26,27] value=" "
```

## prints {"mode":"beautify"}: code

```
shadow:fullscreen-ancestor {
}

```

## prints {"mode":"copy"}: code

```
shadow:fullscreen-ancestor {}
```
