## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,24] delim[24,25] dimension[25,30|25,28|28,30]integer right-parenthesis[30,31] comma[31,32] left-parenthesis[32,33] ident[33,44] colon[44,45] ident[45,53] right-parenthesis[53,54] semicolon[54,55] at-keyword[55,61|56,61] whitespace[61,62] left-parenthesis[62,63] ident[63,66] right-parenthesis[66,67] left-curly-bracket[67,68] ident[68,69] left-curly-bracket[69,70] ident[70,75] colon[75,76] ident[76,79] right-curly-bracket[79,80] right-curly-bracket[80,81] end=81
```

## parses: tree

```
Stylesheet[0,81]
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
  rules[1]: AtRule[55,81] name="media" name[56,61] block[67,81]
    prelude[0]: Whitespace[61,62] value=" "
    prelude[1]: SimpleBlock[62,67] value="("
      value: Ident[63,66] value="--m"
    rules: QualifiedRule[68,80] block[69,80]
      prelude: Ident[68,69] value="a"
      declarations: Declaration[70,79] name="color" name[70,75] value[76,79]
        value: Ident[76,79] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --m (width>400px), (orientation: portrait);
@media (--m) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --m (width>400px),(orientation:portrait);@media (--m){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media (width>400px),(orientation:portrait){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --m (width>400px),(orientation:portrait);@media (--m){a{color:red}}
```
