## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,28] colon[28,29] whitespace[29,30] dimension[30,36|30,34|34,36]number right-parenthesis[36,37] semicolon[37,38] at-keyword[38,44|39,44] whitespace[44,45] left-parenthesis[45,46] ident[46,49] right-parenthesis[49,50] left-curly-bracket[50,51] ident[51,52] left-curly-bracket[52,53] ident[53,58] colon[58,59] ident[59,62] right-curly-bracket[62,63] right-curly-bracket[63,64] end=64
```

## parses: tree

```
Stylesheet[0,64]
  rules[0]: AtRule[0,37] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--m"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: SimpleBlock[18,37] value="("
      value[0]: Ident[19,28] value="MAX-WIDTH"
      value[1]: Colon[28,29] value=":"
      value[2]: Whitespace[29,30] value=" "
      value[3]: Dimension[30,36] name="em" value=30 name[34,36] value[30,34]
  rules[1]: AtRule[38,64] name="media" name[39,44] block[50,64]
    prelude[0]: Whitespace[44,45] value=" "
    prelude[1]: SimpleBlock[45,50] value="("
      value: Ident[46,49] value="--m"
    rules: QualifiedRule[51,63] block[52,63]
      prelude: Ident[51,52] value="a"
      declarations: Declaration[53,62] name="color" name[53,58] value[59,62]
        value: Ident[59,62] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --m (MAX-WIDTH: 30.0em);
@media (--m) {
  a {
    color: red;
  }
}
```

## prints {"mode":"minify"}: code

```
@custom-media --m (width<=30em);@media (--m){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media (width<=30em){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --m (MAX-WIDTH: 30.0em);@media (--m){a{color:red}}
```
