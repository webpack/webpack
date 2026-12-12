## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,11] left-parenthesis[11,12] whitespace[12,14] ident[14,18] whitespace[18,20] colon[20,21] whitespace[21,23] number[23,24]integer whitespace[24,26] right-parenthesis[26,27] whitespace[27,29] left-curly-bracket[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: AtRule[0,31] name="supports" name[1,9] block[29,31]
    prelude[0]: Whitespace[9,11] value="  "
    prelude[1]: SimpleBlock[11,27] value="("
      value[0]: Whitespace[12,14] value="  "
      value[1]: Ident[14,18] value="flex"
      value[2]: Whitespace[18,20] value="  "
      value[3]: Colon[20,21] value=":"
      value[4]: Whitespace[21,23] value="  "
      value[5]: Number[23,24] value=1 integer value[23,24]
      value[6]: Whitespace[24,26] value="  "
    prelude[2]: Whitespace[27,29] value="  "
```

## prints {"mode":"beautify"}: code

```
@supports (  flex  :  1  ) {}
```

## prints {"mode":"copy"}: code

```
@supports  (  flex  :  1  )  {}
```
