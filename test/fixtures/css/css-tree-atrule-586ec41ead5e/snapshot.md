## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,23] colon[23,24] number[24,25]integer right-parenthesis[25,26] left-curly-bracket[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: AtRule[0,28] name="supports" name[1,9] block[26,28]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,26] value="("
      value[0]: Ident[11,23] value="-vendor-name"
      value[1]: Colon[23,24] value=":"
      value[2]: Number[24,25] value=1 integer value[24,25]
```

## prints {"mode":"beautify"}: code

```
@supports (-vendor-name: 1) {
}

```

## prints {"mode":"copy"}: code

```
@supports (-vendor-name:1){}
```
