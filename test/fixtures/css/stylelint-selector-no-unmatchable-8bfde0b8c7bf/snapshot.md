## tokenizes: tokens

```
ident[0,3] delim[3,4] ident[4,8] colon[8,9] ident[9,16] whitespace[16,17] left-curly-bracket[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[17,19]
    prelude[0]: Ident[0,3] value="svg"
    prelude[1]: Delim[3,4] value="|"
    prelude[2]: Ident[4,8] value="path"
    prelude[3]: Colon[8,9] value=":"
    prelude[4]: Ident[9,16] value="checked"
    prelude[5]: Whitespace[16,17] value=" "
```

## prints {"mode":"beautify"}: code

```
svg|path:checked {
}

```

## prints {"mode":"copy"}: code

```
svg|path:checked {}
```
