## tokenizes: tokens

```
ident[0,5] left-square-bracket[5,6] ident[6,10] delim[10,11] ident[11,15] right-square-bracket[15,16] colon[16,17] ident[17,30] colon[30,31] ident[31,36] whitespace[36,37] left-curly-bracket[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[37,39]
    prelude[0]: Ident[0,5] value="input"
    prelude[1]: SimpleBlock[5,16] value="["
      value[0]: Ident[6,10] value="type"
      value[1]: Delim[10,11] value="="
      value[2]: Ident[11,15] value="file"
    prelude[2]: Colon[16,17] value=":"
    prelude[3]: Ident[17,30] value="first-of-type"
    prelude[4]: Colon[30,31] value=":"
    prelude[5]: Ident[31,36] value="focus"
    prelude[6]: Whitespace[36,37] value=" "
```

## prints {"mode":"beautify"}: code

```
input[type="file"]:first-of-type:focus {
}

```

## prints {"mode":"copy"}: code

```
input[type=file]:first-of-type:focus {}
```
