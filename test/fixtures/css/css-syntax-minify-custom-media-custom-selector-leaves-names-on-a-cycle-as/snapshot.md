## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,22] right-parenthesis[22,23] semicolon[23,24] at-keyword[24,37|25,37] whitespace[37,38] ident[38,41] whitespace[41,42] left-parenthesis[42,43] ident[43,46] right-parenthesis[46,47] semicolon[47,48] at-keyword[48,54|49,54] whitespace[54,55] left-parenthesis[55,56] ident[56,59] right-parenthesis[59,60] left-curly-bracket[60,61] ident[61,62] left-curly-bracket[62,63] ident[63,68] colon[68,69] ident[69,72] right-curly-bracket[72,73] right-curly-bracket[73,74] at-keyword[74,80|75,80] whitespace[80,81] left-parenthesis[81,82] ident[82,85] right-parenthesis[85,86] left-curly-bracket[86,87] ident[87,88] left-curly-bracket[88,89] ident[89,94] colon[94,95] ident[95,98] right-curly-bracket[98,99] right-curly-bracket[99,100] end=100
```

## parses: tree

```
Stylesheet[0,100]
  rules[0]: AtRule[0,23] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--a"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: SimpleBlock[18,23] value="("
      value: Ident[19,22] value="--b"
  rules[1]: AtRule[24,47] name="custom-media" name[25,37]
    prelude[0]: Whitespace[37,38] value=" "
    prelude[1]: Ident[38,41] value="--b"
    prelude[2]: Whitespace[41,42] value=" "
    prelude[3]: SimpleBlock[42,47] value="("
      value: Ident[43,46] value="--a"
  rules[2]: AtRule[48,74] name="media" name[49,54] block[60,74]
    prelude[0]: Whitespace[54,55] value=" "
    prelude[1]: SimpleBlock[55,60] value="("
      value: Ident[56,59] value="--a"
    rules: QualifiedRule[61,73] block[62,73]
      prelude: Ident[61,62] value="a"
      declarations: Declaration[63,72] name="color" name[63,68] value[69,72]
        value: Ident[69,72] value="red"
  rules[3]: AtRule[74,100] name="media" name[75,80] block[86,100]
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
@custom-media --a (--b);
@custom-media --b (--a);
@media (--a) {
  a {
    color: red;
  }
}
@media (--b) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --a (--b);@custom-media --b (--a);@media (--a){a{color:red}}@media (--b){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media (--a){a{color:red}}@media (--b){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --a (--b);@custom-media --b (--a);@media (--a){a{color:red}}@media (--b){a{color:red}}
```
