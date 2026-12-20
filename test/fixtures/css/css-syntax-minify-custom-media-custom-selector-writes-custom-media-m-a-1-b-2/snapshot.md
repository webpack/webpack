## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,20] colon[20,21] number[21,22]integer right-parenthesis[22,23] comma[23,24] left-parenthesis[24,25] ident[25,26] colon[26,27] number[27,28]integer right-parenthesis[28,29] semicolon[29,30] at-keyword[30,43|31,43] whitespace[43,44] ident[44,47] whitespace[47,48] ident[48,54] semicolon[54,55] at-keyword[55,61|56,61] whitespace[61,62] left-parenthesis[62,63] ident[63,66] right-parenthesis[66,67] whitespace[67,68] ident[68,71] whitespace[71,72] left-parenthesis[72,73] ident[73,76] right-parenthesis[76,77] left-curly-bracket[77,78] ident[78,79] left-curly-bracket[79,80] ident[80,85] colon[85,86] ident[86,89] right-curly-bracket[89,90] right-curly-bracket[90,91] end=91
```

## parses: tree

```
Stylesheet[0,91]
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
  rules[1]: AtRule[30,54] name="custom-media" name[31,43]
    prelude[0]: Whitespace[43,44] value=" "
    prelude[1]: Ident[44,47] value="--n"
    prelude[2]: Whitespace[47,48] value=" "
    prelude[3]: Ident[48,54] value="screen"
  rules[2]: AtRule[55,91] name="media" name[56,61] block[77,91]
    prelude[0]: Whitespace[61,62] value=" "
    prelude[1]: SimpleBlock[62,67] value="("
      value: Ident[63,66] value="--m"
    prelude[2]: Whitespace[67,68] value=" "
    prelude[3]: Ident[68,71] value="and"
    prelude[4]: Whitespace[71,72] value=" "
    prelude[5]: SimpleBlock[72,77] value="("
      value: Ident[73,76] value="--n"
    rules: QualifiedRule[78,90] block[79,90]
      prelude: Ident[78,79] value="a"
      declarations: Declaration[80,89] name="color" name[80,85] value[86,89]
        value: Ident[86,89] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --m (a:1), (b:2);
@custom-media --n screen;
@media (--m) and (--n) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --m (a:1),(b:2);@custom-media --n screen;@media (--m) and (--n){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media screen and (a:1),screen and (b:2){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --m (a:1),(b:2);@custom-media --n screen;@media (--m) and (--n){a{color:red}}
```
