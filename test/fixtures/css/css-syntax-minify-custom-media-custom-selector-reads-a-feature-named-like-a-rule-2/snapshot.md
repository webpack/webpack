## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] whitespace[19,20] comment[20,27|22,25|20,22]/* whitespace[27,28] ident[28,31] whitespace[31,32] right-parenthesis[32,33] whitespace[33,34] ident[34,37] whitespace[37,38] left-parenthesis[38,39] ident[39,40] colon[40,41] number[41,42]integer right-parenthesis[42,43] semicolon[43,44] at-keyword[44,57|45,57] whitespace[57,58] ident[58,61] whitespace[61,62] left-parenthesis[62,63] ident[63,68] delim[68,69] dimension[69,72|69,70|70,72]integer right-parenthesis[72,73] semicolon[73,74] at-keyword[74,80|75,80] whitespace[80,81] left-parenthesis[81,82] ident[82,85] right-parenthesis[85,86] left-curly-bracket[86,87] ident[87,88] left-curly-bracket[88,89] ident[89,94] colon[94,95] ident[95,98] right-curly-bracket[98,99] right-curly-bracket[99,100] end=100
```

## parses: tree

```
Stylesheet[0,100]
  rules[0]: AtRule[0,43] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--b"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: SimpleBlock[18,33] value="("
      value[0]: Whitespace[19,20] value=" "
      value[1]: Whitespace[27,28] value=" "
      value[2]: Ident[28,31] value="--a"
      value[3]: Whitespace[31,32] value=" "
    prelude[4]: Whitespace[33,34] value=" "
    prelude[5]: Ident[34,37] value="and"
    prelude[6]: Whitespace[37,38] value=" "
    prelude[7]: SimpleBlock[38,43] value="("
      value[0]: Ident[39,40] value="y"
      value[1]: Colon[40,41] value=":"
      value[2]: Number[41,42] value=1 integer value[41,42]
  rules[1]: AtRule[44,73] name="custom-media" name[45,57]
    prelude[0]: Whitespace[57,58] value=" "
    prelude[1]: Ident[58,61] value="--a"
    prelude[2]: Whitespace[61,62] value=" "
    prelude[3]: SimpleBlock[62,73] value="("
      value[0]: Ident[63,68] value="width"
      value[1]: Delim[68,69] value=">"
      value[2]: Dimension[69,72] name="px" value=1 integer name[70,72] value[69,70]
  rules[2]: AtRule[74,100] name="media" name[75,80] block[86,100]
    prelude[0]: Whitespace[80,81] value=" "
    prelude[1]: SimpleBlock[81,86] value="("
      value: Ident[82,85] value="--b"
    rules: QualifiedRule[87,99] block[88,99]
      prelude: Ident[87,88] value="a"
      declarations: Declaration[89,98] name="color" name[89,94] value[95,98]
        value: Ident[95,98] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --b ( /* c */ --a ) and (y:1);
@custom-media --a (width>1px);
@media (--b) {
  a {
    color: red;
  }
}
```

## prints {"mode":"minify"}: code

```
@custom-media --b (--a) and (y:1);@custom-media --a (width>1px);@media (--b){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media (width>1px) and (y:1){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --b ( /* c */ --a ) and (y:1);@custom-media --a (width>1px);@media (--b){a{color:red}}
```
