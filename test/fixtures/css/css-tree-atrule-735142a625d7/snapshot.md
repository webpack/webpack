## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,14] whitespace[14,15] left-parenthesis[15,16] ident[16,20] colon[20,21] whitespace[21,22] number[22,23]integer right-parenthesis[23,24] right-parenthesis[24,25] whitespace[25,26] ident[26,28] whitespace[28,29] left-parenthesis[29,30] ident[30,34] colon[34,35] whitespace[35,36] ident[36,43] right-parenthesis[43,44] whitespace[44,45] left-curly-bracket[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: AtRule[0,47] name="supports" name[1,9] block[45,47]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,25] value="("
      value[0]: Ident[11,14] value="not"
      value[1]: Whitespace[14,15] value=" "
      value[2]: SimpleBlock[15,24] value="("
        value[0]: Ident[16,20] value="flex"
        value[1]: Colon[20,21] value=":"
        value[2]: Whitespace[21,22] value=" "
        value[3]: Number[22,23] value=1 integer value[22,23]
    prelude[2]: Whitespace[25,26] value=" "
    prelude[3]: Ident[26,28] value="or"
    prelude[4]: Whitespace[28,29] value=" "
    prelude[5]: SimpleBlock[29,44] value="("
      value[0]: Ident[30,34] value="grid"
      value[1]: Colon[34,35] value=":"
      value[2]: Whitespace[35,36] value=" "
      value[3]: Ident[36,43] value="support"
    prelude[6]: Whitespace[44,45] value=" "
```

## prints {"mode":"beautify"}: code

```
@supports (not (flex: 1)) or (grid: support) {
}

```

## prints {"mode":"copy"}: code

```
@supports (not (flex: 1)) or (grid: support) {}
```
