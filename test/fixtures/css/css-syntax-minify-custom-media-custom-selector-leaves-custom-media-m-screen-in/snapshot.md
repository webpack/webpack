## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] ident[18,24] semicolon[24,25] at-keyword[25,31|26,31] whitespace[31,32] left-parenthesis[32,33] left-parenthesis[33,34] ident[34,37] right-parenthesis[37,38] whitespace[38,39] ident[39,42] whitespace[42,43] left-parenthesis[43,44] ident[44,49] right-parenthesis[49,50] right-parenthesis[50,51] left-curly-bracket[51,52] ident[52,53] left-curly-bracket[53,54] ident[54,59] colon[59,60] ident[60,63] right-curly-bracket[63,64] right-curly-bracket[64,65] end=65
```

## parses: tree

```
Stylesheet[0,65]
  rules[0]: AtRule[0,24] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--m"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: Ident[18,24] value="screen"
  rules[1]: AtRule[25,65] name="media" name[26,31] block[51,65]
    prelude[0]: Whitespace[31,32] value=" "
    prelude[1]: SimpleBlock[32,51] value="("
      value[0]: SimpleBlock[33,38] value="("
        value: Ident[34,37] value="--m"
      value[1]: Whitespace[38,39] value=" "
      value[2]: Ident[39,42] value="and"
      value[3]: Whitespace[42,43] value=" "
      value[4]: SimpleBlock[43,50] value="("
        value: Ident[44,49] value="hover"
    rules: QualifiedRule[52,64] block[53,64]
      prelude: Ident[52,53] value="a"
      declarations: Declaration[54,63] name="color" name[54,59] value[60,63]
        value: Ident[60,63] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --m screen;
@media ((--m) and (hover)) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --m screen;@media ((--m) and (hover)){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media ((--m) and (hover)){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --m screen;@media ((--m) and (hover)){a{color:red}}
```
