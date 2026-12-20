## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,11] right-parenthesis[11,12] left-curly-bracket[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] ident[21,24] right-curly-bracket[24,25] right-curly-bracket[25,26] at-keyword[26,39|27,39] whitespace[39,40] ident[40,43] whitespace[43,44] left-parenthesis[44,45] ident[45,50] delim[50,51] dimension[51,56|51,54|54,56]integer right-parenthesis[56,57] semicolon[57,58] end=58
```

## parses: tree

```
Stylesheet[0,58]
  rules[0]: AtRule[0,26] name="media" name[1,6] block[12,26]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,12] value="("
      value: Ident[8,11] value="--m"
    rules: QualifiedRule[13,25] block[14,25]
      prelude: Ident[13,14] value="a"
      declarations: Declaration[15,24] name="color" name[15,20] value[21,24]
        value: Ident[21,24] value="red"
  rules[1]: AtRule[26,57] name="custom-media" name[27,39]
    prelude[0]: Whitespace[39,40] value=" "
    prelude[1]: Ident[40,43] value="--m"
    prelude[2]: Whitespace[43,44] value=" "
    prelude[3]: SimpleBlock[44,57] value="("
      value[0]: Ident[45,50] value="width"
      value[1]: Delim[50,51] value=">"
      value[2]: Dimension[51,56] name="px" value=400 integer name[54,56] value[51,54]
```

## prints {"mode":"beautify"}: code

```
@media (--m) {
  a {
    color: red;
  }
}
@custom-media --m (width>400px);

```

## prints {"mode":"minify"}: code

```
@media (--m){a{color:red}}@custom-media --m (width>400px);
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media (width>400px){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media (--m){a{color:red}}@custom-media --m (width>400px);
```
