## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] ident[18,21] whitespace[21,22] ident[22,25] whitespace[25,26] left-parenthesis[26,27] ident[27,36] colon[36,37] dimension[37,41|37,39|39,41]integer right-parenthesis[41,42] semicolon[42,43] at-keyword[43,49|44,49] whitespace[49,50] left-parenthesis[50,51] ident[51,54] right-parenthesis[54,55] left-curly-bracket[55,56] ident[56,57] left-curly-bracket[57,58] ident[58,63] colon[63,64] ident[64,67] right-curly-bracket[67,68] right-curly-bracket[68,69] end=69
```

## parses: tree

```
Stylesheet[0,69]
  rules[0]: AtRule[0,42] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--m"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: Ident[18,21] value="all"
    prelude[4]: Whitespace[21,22] value=" "
    prelude[5]: Ident[22,25] value="and"
    prelude[6]: Whitespace[25,26] value=" "
    prelude[7]: SimpleBlock[26,42] value="("
      value[0]: Ident[27,36] value="min-width"
      value[1]: Colon[36,37] value=":"
      value[2]: Dimension[37,41] name="em" value=30 integer name[39,41] value[37,39]
  rules[1]: AtRule[43,69] name="media" name[44,49] block[55,69]
    prelude[0]: Whitespace[49,50] value=" "
    prelude[1]: SimpleBlock[50,55] value="("
      value: Ident[51,54] value="--m"
    rules: QualifiedRule[56,68] block[57,68]
      prelude: Ident[56,57] value="a"
      declarations: Declaration[58,67] name="color" name[58,63] value[64,67]
        value: Ident[64,67] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --m all and (min-width: 30em);
@media (--m) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --m (width>=30em);@media (--m){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media (width>=30em){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --m all and (min-width:30em);@media (--m){a{color:red}}
```
