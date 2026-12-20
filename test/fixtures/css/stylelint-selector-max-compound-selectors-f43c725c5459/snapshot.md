## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] ident[5,10] colon[10,11] colon[11,12] ident[12,28] whitespace[28,29] left-curly-bracket[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[29,31]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    prelude[3]: Ident[5,10] value="input"
    prelude[4]: Colon[10,11] value=":"
    prelude[5]: Colon[11,12] value=":"
    prelude[6]: Ident[12,28] value="-moz-placeholder"
    prelude[7]: Whitespace[28,29] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo input::-moz-placeholder {
}

```

## prints {"mode":"copy"}: code

```
.foo input::-moz-placeholder {}
```
