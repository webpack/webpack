## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,28] colon[28,29] dimension[29,33|29,31|31,33]integer right-parenthesis[33,34] semicolon[34,35] at-keyword[35,48|36,48] whitespace[48,49] ident[49,52] whitespace[52,53] left-parenthesis[53,54] ident[54,57] right-parenthesis[57,58] whitespace[58,59] ident[59,62] whitespace[62,63] left-parenthesis[63,64] ident[64,71] colon[71,72] ident[72,76] right-parenthesis[76,77] semicolon[77,78] at-keyword[78,84|79,84] whitespace[84,85] left-parenthesis[85,86] ident[86,89] right-parenthesis[89,90] left-curly-bracket[90,91] ident[91,92] left-curly-bracket[92,93] ident[93,98] colon[98,99] ident[99,102] right-curly-bracket[102,103] right-curly-bracket[103,104] end=104
```

## parses: tree

```
Stylesheet[0,104]
  rules[0]: AtRule[0,34] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--a"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: SimpleBlock[18,34] value="("
      value[0]: Ident[19,28] value="min-width"
      value[1]: Colon[28,29] value=":"
      value[2]: Dimension[29,33] name="em" value=30 integer name[31,33] value[29,31]
  rules[1]: AtRule[35,77] name="custom-media" name[36,48]
    prelude[0]: Whitespace[48,49] value=" "
    prelude[1]: Ident[49,52] value="--b"
    prelude[2]: Whitespace[52,53] value=" "
    prelude[3]: SimpleBlock[53,58] value="("
      value: Ident[54,57] value="--a"
    prelude[4]: Whitespace[58,59] value=" "
    prelude[5]: Ident[59,62] value="and"
    prelude[6]: Whitespace[62,63] value=" "
    prelude[7]: SimpleBlock[63,77] value="("
      value[0]: Ident[64,71] value="pointer"
      value[1]: Colon[71,72] value=":"
      value[2]: Ident[72,76] value="fine"
  rules[2]: AtRule[78,104] name="media" name[79,84] block[90,104]
    prelude[0]: Whitespace[84,85] value=" "
    prelude[1]: SimpleBlock[85,90] value="("
      value: Ident[86,89] value="--b"
    rules: QualifiedRule[91,103] block[92,103]
      prelude: Ident[91,92] value="a"
      declarations: Declaration[93,102] name="color" name[93,98] value[99,102]
        value: Ident[99,102] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --a (min-width: 30em);
@custom-media --b (--a) and (pointer: fine);
@media (--b) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --a (width>=30em);@custom-media --b (--a) and (pointer:fine);@media (--b){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media (width>=30em) and (pointer:fine){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --a (min-width:30em);@custom-media --b (--a) and (pointer:fine);@media (--b){a{color:red}}
```
