## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,22] right-parenthesis[22,23] whitespace[23,24] ident[24,27] whitespace[27,28] left-parenthesis[28,29] ident[29,34] right-parenthesis[34,35] semicolon[35,36] at-keyword[36,49|37,49] whitespace[49,50] ident[50,53] whitespace[53,54] left-parenthesis[54,55] ident[55,60] delim[60,61] dimension[61,64|61,62|62,64]integer right-parenthesis[64,65] semicolon[65,66] at-keyword[66,72|67,72] whitespace[72,73] left-parenthesis[73,74] ident[74,77] right-parenthesis[77,78] left-curly-bracket[78,79] ident[79,80] left-curly-bracket[80,81] ident[81,86] colon[86,87] ident[87,90] right-curly-bracket[90,91] right-curly-bracket[91,92] end=92
```

## parses: tree

```
Stylesheet[0,92]
  rules[0]: AtRule[0,35] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--b"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: SimpleBlock[18,23] value="("
      value: Ident[19,22] value="--a"
    prelude[4]: Whitespace[23,24] value=" "
    prelude[5]: Ident[24,27] value="and"
    prelude[6]: Whitespace[27,28] value=" "
    prelude[7]: SimpleBlock[28,35] value="("
      value: Ident[29,34] value="hover"
  rules[1]: AtRule[36,65] name="custom-media" name[37,49]
    prelude[0]: Whitespace[49,50] value=" "
    prelude[1]: Ident[50,53] value="--a"
    prelude[2]: Whitespace[53,54] value=" "
    prelude[3]: SimpleBlock[54,65] value="("
      value[0]: Ident[55,60] value="width"
      value[1]: Delim[60,61] value=">"
      value[2]: Dimension[61,64] name="px" value=1 integer name[62,64] value[61,62]
  rules[2]: AtRule[66,92] name="media" name[67,72] block[78,92]
    prelude[0]: Whitespace[72,73] value=" "
    prelude[1]: SimpleBlock[73,78] value="("
      value: Ident[74,77] value="--b"
    rules: QualifiedRule[79,91] block[80,91]
      prelude: Ident[79,80] value="a"
      declarations: Declaration[81,90] name="color" name[81,86] value[87,90]
        value: Ident[87,90] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --b (--a) and (hover);
@custom-media --a (width>1px);
@media (--b) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --b (--a) and (hover);@custom-media --a (width>1px);@media (--b){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media (width>1px) and (hover){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --b (--a) and (hover);@custom-media --a (width>1px);@media (--b){a{color:red}}
```
