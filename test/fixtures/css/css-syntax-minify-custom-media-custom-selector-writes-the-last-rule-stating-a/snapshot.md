## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,24] delim[24,25] dimension[25,28|25,26|26,28]integer right-parenthesis[28,29] semicolon[29,30] at-keyword[30,36|31,36] whitespace[36,37] left-parenthesis[37,38] ident[38,41] right-parenthesis[41,42] left-curly-bracket[42,43] ident[43,44] left-curly-bracket[44,45] ident[45,50] colon[50,51] ident[51,54] right-curly-bracket[54,55] right-curly-bracket[55,56] at-keyword[56,69|57,69] whitespace[69,70] ident[70,73] whitespace[73,74] left-parenthesis[74,75] ident[75,80] delim[80,81] dimension[81,84|81,82|82,84]integer right-parenthesis[84,85] semicolon[85,86] end=86
```

## parses: tree

```
Stylesheet[0,86]
  rules[0]: AtRule[0,29] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--m"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: SimpleBlock[18,29] value="("
      value[0]: Ident[19,24] value="width"
      value[1]: Delim[24,25] value=">"
      value[2]: Dimension[25,28] name="px" value=1 integer name[26,28] value[25,26]
  rules[1]: AtRule[30,56] name="media" name[31,36] block[42,56]
    prelude[0]: Whitespace[36,37] value=" "
    prelude[1]: SimpleBlock[37,42] value="("
      value: Ident[38,41] value="--m"
    rules: QualifiedRule[43,55] block[44,55]
      prelude: Ident[43,44] value="a"
      declarations: Declaration[45,54] name="color" name[45,50] value[51,54]
        value: Ident[51,54] value="red"
  rules[2]: AtRule[56,85] name="custom-media" name[57,69]
    prelude[0]: Whitespace[69,70] value=" "
    prelude[1]: Ident[70,73] value="--m"
    prelude[2]: Whitespace[73,74] value=" "
    prelude[3]: SimpleBlock[74,85] value="("
      value[0]: Ident[75,80] value="width"
      value[1]: Delim[80,81] value=">"
      value[2]: Dimension[81,84] name="px" value=2 integer name[82,84] value[81,82]
```

## prints {"mode":"beautify"}: code

```
@custom-media --m (width>1px);
@media (--m) {
  a {
    color: red;
  }
}
@custom-media --m (width>2px);

```

## prints {"mode":"minify"}: code

```
@custom-media --m (width>1px);@media (--m){a{color:red}}@custom-media --m (width>2px);
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media (width>2px){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --m (width>1px);@media (--m){a{color:red}}@custom-media --m (width>2px);
```
