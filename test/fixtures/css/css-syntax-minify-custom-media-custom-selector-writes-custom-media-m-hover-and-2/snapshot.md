## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,24] right-parenthesis[24,25] whitespace[25,26] ident[26,29] comment[29,33|31,31|29,31]/* left-parenthesis[33,34] ident[34,39] right-parenthesis[39,40] semicolon[40,41] at-keyword[41,47|42,47] whitespace[47,48] ident[48,51] whitespace[51,52] left-parenthesis[52,53] ident[53,56] right-parenthesis[56,57] left-curly-bracket[57,58] ident[58,59] left-curly-bracket[59,60] ident[60,65] colon[65,66] ident[66,69] right-curly-bracket[69,70] right-curly-bracket[70,71] end=71
```

## parses: tree

```
Stylesheet[0,71]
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
  rules[1]: AtRule[41,71] name="media" name[42,47] block[57,71]
    prelude[0]: Whitespace[47,48] value=" "
    prelude[1]: Ident[48,51] value="not"
    prelude[2]: Whitespace[51,52] value=" "
    prelude[3]: SimpleBlock[52,57] value="("
      value: Ident[53,56] value="--m"
    rules: QualifiedRule[58,70] block[59,70]
      prelude: Ident[58,59] value="a"
      declarations: Declaration[60,69] name="color" name[60,65] value[66,69]
        value: Ident[66,69] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --m (hover) and/**/(color);
@media not (--m) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --m (hover) and/**/(color);@media not (--m){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media not ((hover) and/**/(color)){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --m (hover) and/**/(color);@media not (--m){a{color:red}}
```
