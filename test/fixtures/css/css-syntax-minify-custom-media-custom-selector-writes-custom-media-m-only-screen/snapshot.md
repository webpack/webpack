## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] ident[18,22] whitespace[22,23] ident[23,29] semicolon[29,30] at-keyword[30,36|31,36] whitespace[36,37] left-parenthesis[37,38] ident[38,41] right-parenthesis[41,42] whitespace[42,43] ident[43,46] whitespace[46,47] left-parenthesis[47,48] ident[48,53] right-parenthesis[53,54] left-curly-bracket[54,55] ident[55,56] left-curly-bracket[56,57] ident[57,62] colon[62,63] ident[63,66] right-curly-bracket[66,67] right-curly-bracket[67,68] end=68
```

## parses: tree

```
Stylesheet[0,68]
  rules[0]: AtRule[0,29] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--m"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: Ident[18,22] value="only"
    prelude[4]: Whitespace[22,23] value=" "
    prelude[5]: Ident[23,29] value="screen"
  rules[1]: AtRule[30,68] name="media" name[31,36] block[54,68]
    prelude[0]: Whitespace[36,37] value=" "
    prelude[1]: SimpleBlock[37,42] value="("
      value: Ident[38,41] value="--m"
    prelude[2]: Whitespace[42,43] value=" "
    prelude[3]: Ident[43,46] value="and"
    prelude[4]: Whitespace[46,47] value=" "
    prelude[5]: SimpleBlock[47,54] value="("
      value: Ident[48,53] value="color"
    rules: QualifiedRule[55,67] block[56,67]
      prelude: Ident[55,56] value="a"
      declarations: Declaration[57,66] name="color" name[57,62] value[63,66]
        value: Ident[63,66] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --m only screen;
@media (--m) and (color) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --m only screen;@media (--m) and (color){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media only screen and (color){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --m only screen;@media (--m) and (color){a{color:red}}
```
