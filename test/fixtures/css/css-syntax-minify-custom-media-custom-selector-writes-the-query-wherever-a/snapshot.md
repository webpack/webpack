## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,24] delim[24,25] dimension[25,30|25,28|28,30]integer right-parenthesis[30,31] semicolon[31,32] at-keyword[32,38|33,38] whitespace[38,39] left-parenthesis[39,40] ident[40,43] right-parenthesis[43,44] left-curly-bracket[44,45] ident[45,46] left-curly-bracket[46,47] ident[47,52] colon[52,53] ident[53,56] right-curly-bracket[56,57] right-curly-bracket[57,58] end=58
```

## parses: tree

```
Stylesheet[0,58]
  rules[0]: AtRule[0,31] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--m"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: SimpleBlock[18,31] value="("
      value[0]: Ident[19,24] value="width"
      value[1]: Delim[24,25] value=">"
      value[2]: Dimension[25,30] name="px" value=400 integer name[28,30] value[25,28]
  rules[1]: AtRule[32,58] name="media" name[33,38] block[44,58]
    prelude[0]: Whitespace[38,39] value=" "
    prelude[1]: SimpleBlock[39,44] value="("
      value: Ident[40,43] value="--m"
    rules: QualifiedRule[45,57] block[46,57]
      prelude: Ident[45,46] value="a"
      declarations: Declaration[47,56] name="color" name[47,52] value[53,56]
        value: Ident[53,56] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --m (width>400px);
@media (--m) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --m (width>400px);@media (--m){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media (width>400px){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
@custom-media --m (width>400px);@media (--m){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --m (width>400px);@media (--m){a{color:red}}
```
