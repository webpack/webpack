## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] left-parenthesis[11,12] ident[12,13] colon[13,14] ident[14,15] right-parenthesis[15,16] whitespace[16,17] ident[17,20] whitespace[20,21] left-parenthesis[21,22] ident[22,23] colon[23,24] ident[24,25] right-parenthesis[25,26] right-parenthesis[26,27] whitespace[27,28] ident[28,30] whitespace[30,31] left-parenthesis[31,32] ident[32,42] colon[42,43] ident[43,47] right-parenthesis[47,48] left-curly-bracket[48,49] ident[49,50] left-curly-bracket[50,51] ident[51,52] colon[52,53] number[53,54]integer right-curly-bracket[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: AtRule[0,56] name="supports" name[1,9] block[48,56]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,27] value="("
      value[0]: SimpleBlock[11,16] value="("
        value[0]: Ident[12,13] value="a"
        value[1]: Colon[13,14] value=":"
        value[2]: Ident[14,15] value="b"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Ident[17,20] value="and"
      value[3]: Whitespace[20,21] value=" "
      value[4]: SimpleBlock[21,26] value="("
        value[0]: Ident[22,23] value="c"
        value[1]: Colon[23,24] value=":"
        value[2]: Ident[24,25] value="d"
    prelude[2]: Whitespace[27,28] value=" "
    prelude[3]: Ident[28,30] value="or"
    prelude[4]: Whitespace[30,31] value=" "
    prelude[5]: SimpleBlock[31,48] value="("
      value[0]: Ident[32,42] value="mask-image"
      value[1]: Colon[42,43] value=":"
      value[2]: Ident[43,47] value="none"
    rules: QualifiedRule[49,55] block[50,55]
      prelude: Ident[49,50] value="a"
      declarations: Declaration[51,54] name="x" name[51,52] value[53,54]
        value: Number[53,54] value=1 integer value[53,54]
```

## prints {"mode":"beautify"}: code

```
@supports ((a: b) and (c: d)) or (mask-image: none) {
  a {
    x: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports((a:b) and (c:d)) or (mask-image:none){a{x:1}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@supports((a:b) and (c:d)) or (mask-image:none){a{x:1}}
```

## prints {"mode":"copy"}: code

```
@supports ((a:b) and (c:d)) or (mask-image:none){a{x:1}}
```
