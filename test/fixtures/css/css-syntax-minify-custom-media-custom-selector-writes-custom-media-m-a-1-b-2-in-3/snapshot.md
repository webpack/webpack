## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,20] colon[20,21] number[21,22]integer right-parenthesis[22,23] comma[23,24] left-parenthesis[24,25] ident[25,26] colon[26,27] number[27,28]integer right-parenthesis[28,29] semicolon[29,30] at-keyword[30,36|31,36] whitespace[36,37] ident[37,42] comma[42,43] left-parenthesis[43,44] ident[44,47] right-parenthesis[47,48] left-curly-bracket[48,49] ident[49,50] left-curly-bracket[50,51] ident[51,56] colon[56,57] ident[57,60] right-curly-bracket[60,61] right-curly-bracket[61,62] end=62
```

## parses: tree

```
Stylesheet[0,62]
  rules[0]: AtRule[0,29] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--m"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: SimpleBlock[18,23] value="("
      value[0]: Ident[19,20] value="a"
      value[1]: Colon[20,21] value=":"
      value[2]: Number[21,22] value=1 integer value[21,22]
    prelude[4]: Comma[23,24] value=","
    prelude[5]: SimpleBlock[24,29] value="("
      value[0]: Ident[25,26] value="b"
      value[1]: Colon[26,27] value=":"
      value[2]: Number[27,28] value=2 integer value[27,28]
  rules[1]: AtRule[30,62] name="media" name[31,36] block[48,62]
    prelude[0]: Whitespace[36,37] value=" "
    prelude[1]: Ident[37,42] value="print"
    prelude[2]: Comma[42,43] value=","
    prelude[3]: SimpleBlock[43,48] value="("
      value: Ident[44,47] value="--m"
    rules: QualifiedRule[49,61] block[50,61]
      prelude: Ident[49,50] value="a"
      declarations: Declaration[51,60] name="color" name[51,56] value[57,60]
        value: Ident[57,60] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --m (a:1), (b:2);
@media print, (--m) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --m (a:1),(b:2);@media print,(--m){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media print,(a:1),(b:2){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --m (a:1),(b:2);@media print,(--m){a{color:red}}
```
