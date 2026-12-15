## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,19] colon[19,20] whitespace[20,21] number[21,22]integer right-parenthesis[22,23] left-curly-bracket[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: AtRule[0,25] name="supports" name[1,9] block[23,25]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,23] value="("
      value[0]: Ident[11,19] value="--custom"
      value[1]: Colon[19,20] value=":"
      value[2]: Whitespace[20,21] value=" "
      value[3]: Number[21,22] value=1 integer value[21,22]
```

## prints {"mode":"beautify"}: code

```
@supports (--custom: 1) {
}

```

## prints {"mode":"copy"}: code

```
@supports (--custom: 1){}
```
