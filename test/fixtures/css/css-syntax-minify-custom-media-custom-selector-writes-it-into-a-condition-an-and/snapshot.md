## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,24] delim[24,25] dimension[25,30|25,28|28,30]integer right-parenthesis[30,31] semicolon[31,32] at-keyword[32,38|33,38] whitespace[38,39] ident[39,45] whitespace[45,46] ident[46,49] whitespace[49,50] left-parenthesis[50,51] ident[51,54] right-parenthesis[54,55] left-curly-bracket[55,56] ident[56,57] left-curly-bracket[57,58] ident[58,63] colon[63,64] ident[64,67] right-curly-bracket[67,68] right-curly-bracket[68,69] end=69
```

## parses: tree

```
Stylesheet[0,69]
  rules[0]: AtRule[0,31] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--m"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: SimpleBlock[18,31] value="("
      value[0]: Ident[19,24] value="width"
      value[1]: Delim[24,25] value=">"
      value[2]: Dimension[25,30] name="px" value=400 integer name[28,30] value[25,28]
  rules[1]: AtRule[32,69] name="media" name[33,38] block[55,69]
    prelude[0]: Whitespace[38,39] value=" "
    prelude[1]: Ident[39,45] value="screen"
    prelude[2]: Whitespace[45,46] value=" "
    prelude[3]: Ident[46,49] value="and"
    prelude[4]: Whitespace[49,50] value=" "
    prelude[5]: SimpleBlock[50,55] value="("
      value: Ident[51,54] value="--m"
    rules: QualifiedRule[56,68] block[57,68]
      prelude: Ident[56,57] value="a"
      declarations: Declaration[58,67] name="color" name[58,63] value[64,67]
        value: Ident[64,67] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --m (width>400px);
@media screen and (--m) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --m (width>400px);@media screen and (--m){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media screen and (width>400px){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --m (width>400px);@media screen and (--m){a{color:red}}
```
