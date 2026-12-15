## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,16] whitespace[16,17] dimension[17,19|17,18|18,19]integer semicolon[19,20] ident[20,29] colon[29,30] ident[30,34] whitespace[34,35] dimension[35,37|35,36|36,37]integer comma[37,38] ident[38,50] whitespace[50,51] dimension[51,53|51,52|52,53]integer right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: QualifiedRule[0,54] block[1,54]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,19] name="animation" name[2,11] value[12,19]
      value[0]: Ident[12,16] value="spin"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Dimension[17,19] name="s" value=1 integer name[18,19] value[17,18]
    declarations[1]: Declaration[20,53] name="animation" name[20,29] value[30,53]
      value[0]: Ident[30,34] value="spin"
      value[1]: Whitespace[34,35] value=" "
      value[2]: Dimension[35,37] name="s" value=1 integer name[36,37] value[35,36]
      value[3]: Comma[37,38] value=","
      value[4]: Ident[38,50] value="-webkit-spin"
      value[5]: Whitespace[50,51] value=" "
      value[6]: Dimension[51,53] name="s" value=1 integer name[52,53] value[51,52]
```

## prints {"mode":"beautify"}: code

```
a {
  animation: spin 1s;
  animation:
    spin 1s,
    -webkit-spin 1s;
}

```

## prints {"mode":"minify"}: code

```
a{animation:spin 1s,-webkit-spin 1s}
```

## prints {"mode":"copy"}: code

```
a{animation:spin 1s;animation:spin 1s,-webkit-spin 1s}
```
