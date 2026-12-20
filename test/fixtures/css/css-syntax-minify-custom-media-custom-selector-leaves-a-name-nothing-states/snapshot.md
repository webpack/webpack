## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,24] delim[24,25] dimension[25,30|25,28|28,30]integer right-parenthesis[30,31] semicolon[31,32] at-keyword[32,38|33,38] whitespace[38,39] left-parenthesis[39,40] ident[40,46] right-parenthesis[46,47] left-curly-bracket[47,48] ident[48,49] left-curly-bracket[49,50] ident[50,55] colon[55,56] ident[56,59] right-curly-bracket[59,60] right-curly-bracket[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules[0]: AtRule[0,31] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--m"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: SimpleBlock[18,31] value="("
      value[0]: Ident[19,24] value="width"
      value[1]: Delim[24,25] value=">"
      value[2]: Dimension[25,30] name="px" value=400 integer name[28,30] value[25,28]
  rules[1]: AtRule[32,61] name="media" name[33,38] block[47,61]
    prelude[0]: Whitespace[38,39] value=" "
    prelude[1]: SimpleBlock[39,47] value="("
      value: Ident[40,46] value="--nope"
    rules: QualifiedRule[48,60] block[49,60]
      prelude: Ident[48,49] value="a"
      declarations: Declaration[50,59] name="color" name[50,55] value[56,59]
        value: Ident[56,59] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --m (width>400px);
@media (--nope) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --m (width>400px);@media (--nope){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media (--nope){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --m (width>400px);@media (--nope){a{color:red}}
```
