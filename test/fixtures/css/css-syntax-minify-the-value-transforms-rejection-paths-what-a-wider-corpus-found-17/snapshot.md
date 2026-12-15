## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,12] colon[12,13] ident[13,14] right-parenthesis[14,15] left-curly-bracket[15,16] delim[16,17] ident[17,18] comma[18,19] delim[19,20] ident[20,21] left-curly-bracket[21,22] ident[22,26] colon[26,27] dimension[27,30|27,28|28,30]integer semicolon[30,31] ident[31,36] colon[36,37] dimension[37,40|37,38|38,40]integer right-curly-bracket[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: AtRule[0,42] name="supports" name[1,9] block[15,42]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,15] value="("
      value[0]: Ident[11,12] value="x"
      value[1]: Colon[12,13] value=":"
      value[2]: Ident[13,14] value="y"
    rules: QualifiedRule[16,41] block[21,41]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,18] value="a"
      prelude[2]: Comma[18,19] value=","
      prelude[3]: Delim[19,20] value="."
      prelude[4]: Ident[20,21] value="b"
      declarations[0]: Declaration[22,30] name="left" name[22,26] value[27,30]
        value: Dimension[27,30] name="px" value=1 integer name[28,30] value[27,28]
      declarations[1]: Declaration[31,40] name="right" name[31,36] value[37,40]
        value: Dimension[37,40] name="px" value=1 integer name[38,40] value[37,38]
```

## prints {"mode":"beautify"}: code

```
@supports (x: y) {
  .a,
  .b {
    left: 1px;
    right: 1px;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(x:y){.a,.b{left:1px;right:1px}}
```

## prints {"mode":"copy"}: code

```
@supports (x:y){.a,.b{left:1px;right:1px}}
```
