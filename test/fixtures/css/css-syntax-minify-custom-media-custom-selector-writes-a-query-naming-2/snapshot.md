## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,24] delim[24,25] dimension[25,30|25,28|28,30]integer right-parenthesis[30,31] comma[31,32] left-parenthesis[32,33] ident[33,44] colon[44,45] ident[45,53] right-parenthesis[53,54] semicolon[54,55] at-keyword[55,61|56,61] whitespace[61,62] ident[62,68] whitespace[68,69] ident[69,72] whitespace[72,73] left-parenthesis[73,74] ident[74,77] right-parenthesis[77,78] left-curly-bracket[78,79] ident[79,80] left-curly-bracket[80,81] ident[81,86] colon[86,87] ident[87,90] right-curly-bracket[90,91] right-curly-bracket[91,92] end=92
```

## parses: tree

```
Stylesheet[0,92]
  rules[0]: AtRule[0,54] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--m"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: SimpleBlock[18,31] value="("
      value[0]: Ident[19,24] value="width"
      value[1]: Delim[24,25] value=">"
      value[2]: Dimension[25,30] name="px" value=400 integer name[28,30] value[25,28]
    prelude[4]: Comma[31,32] value=","
    prelude[5]: SimpleBlock[32,54] value="("
      value[0]: Ident[33,44] value="orientation"
      value[1]: Colon[44,45] value=":"
      value[2]: Ident[45,53] value="portrait"
  rules[1]: AtRule[55,92] name="media" name[56,61] block[78,92]
    prelude[0]: Whitespace[61,62] value=" "
    prelude[1]: Ident[62,68] value="screen"
    prelude[2]: Whitespace[68,69] value=" "
    prelude[3]: Ident[69,72] value="and"
    prelude[4]: Whitespace[72,73] value=" "
    prelude[5]: SimpleBlock[73,78] value="("
      value: Ident[74,77] value="--m"
    rules: QualifiedRule[79,91] block[80,91]
      prelude: Ident[79,80] value="a"
      declarations: Declaration[81,90] name="color" name[81,86] value[87,90]
        value: Ident[87,90] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --m (width>400px), (orientation: portrait);
@media screen and (--m) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --m (width>400px),(orientation:portrait);@media screen and (--m){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media screen and (width>400px),screen and (orientation:portrait){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --m (width>400px),(orientation:portrait);@media screen and (--m){a{color:red}}
```
