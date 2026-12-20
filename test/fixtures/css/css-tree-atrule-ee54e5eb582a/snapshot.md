## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,13] whitespace[13,14] left-parenthesis[14,15] ident[15,19] colon[19,20] whitespace[20,21] number[21,22]integer right-parenthesis[22,23] whitespace[23,24] left-curly-bracket[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: AtRule[0,26] name="supports" name[1,9] block[24,26]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,13] value="not"
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: SimpleBlock[14,23] value="("
      value[0]: Ident[15,19] value="flex"
      value[1]: Colon[19,20] value=":"
      value[2]: Whitespace[20,21] value=" "
      value[3]: Number[21,22] value=1 integer value[21,22]
    prelude[4]: Whitespace[23,24] value=" "
```

## prints {"mode":"beautify"}: code

```
@supports not (flex: 1) {
}

```

## prints {"mode":"copy"}: code

```
@supports not (flex: 1) {}
```
