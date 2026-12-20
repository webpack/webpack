## tokenizes: tokens

```
ident[0,5] colon[5,6] colon[6,7] ident[7,23] whitespace[23,24] left-curly-bracket[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[24,27]
    prelude[0]: Ident[0,5] value="input"
    prelude[1]: Colon[5,6] value=":"
    prelude[2]: Colon[6,7] value=":"
    prelude[3]: Ident[7,23] value="-moz-placeholder"
    prelude[4]: Whitespace[23,24] value=" "
```

## prints {"mode":"beautify"}: code

```
input::-moz-placeholder {
}

```

## prints {"mode":"copy"}: code

```
input::-moz-placeholder { }
```
