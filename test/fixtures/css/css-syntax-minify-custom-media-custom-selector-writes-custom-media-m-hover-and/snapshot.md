## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,24] right-parenthesis[24,25] whitespace[25,26] ident[26,29] comment[29,33|31,31|29,31]/* left-parenthesis[33,34] ident[34,39] right-parenthesis[39,40] semicolon[40,41] at-keyword[41,47|42,47] whitespace[47,48] left-parenthesis[48,49] ident[49,52] right-parenthesis[52,53] whitespace[53,54] ident[54,57] whitespace[57,58] left-parenthesis[58,59] ident[59,60] colon[60,61] number[61,62]integer right-parenthesis[62,63] left-curly-bracket[63,64] ident[64,65] left-curly-bracket[65,66] ident[66,71] colon[71,72] ident[72,75] right-curly-bracket[75,76] right-curly-bracket[76,77] end=77
```

## parses: tree

```
Stylesheet[0,77]
  rules[0]: AtRule[0,40] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--m"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: SimpleBlock[18,25] value="("
      value: Ident[19,24] value="hover"
    prelude[4]: Whitespace[25,26] value=" "
    prelude[5]: Ident[26,29] value="and"
    prelude[6]: SimpleBlock[33,40] value="("
      value: Ident[34,39] value="color"
  rules[1]: AtRule[41,77] name="media" name[42,47] block[63,77]
    prelude[0]: Whitespace[47,48] value=" "
    prelude[1]: SimpleBlock[48,53] value="("
      value: Ident[49,52] value="--m"
    prelude[2]: Whitespace[53,54] value=" "
    prelude[3]: Ident[54,57] value="and"
    prelude[4]: Whitespace[57,58] value=" "
    prelude[5]: SimpleBlock[58,63] value="("
      value[0]: Ident[59,60] value="c"
      value[1]: Colon[60,61] value=":"
      value[2]: Number[61,62] value=3 integer value[61,62]
    rules: QualifiedRule[64,76] block[65,76]
      prelude: Ident[64,65] value="a"
      declarations: Declaration[66,75] name="color" name[66,71] value[72,75]
        value: Ident[72,75] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --m (hover) and/**/(color);
@media (--m) and (c:3) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --m (hover) and/**/(color);@media (--m) and (c:3){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media (hover) and/**/(color) and (c:3){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --m (hover) and/**/(color);@media (--m) and (c:3){a{color:red}}
```
