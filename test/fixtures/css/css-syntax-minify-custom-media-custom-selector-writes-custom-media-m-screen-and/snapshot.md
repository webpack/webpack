## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] ident[18,24] whitespace[24,25] ident[25,28] whitespace[28,29] left-parenthesis[29,30] ident[30,35] right-parenthesis[35,36] semicolon[36,37] at-keyword[37,43|38,43] whitespace[43,44] left-parenthesis[44,45] ident[45,48] right-parenthesis[48,49] whitespace[49,50] ident[50,53] whitespace[53,54] left-parenthesis[54,55] ident[55,60] right-parenthesis[60,61] left-curly-bracket[61,62] ident[62,63] left-curly-bracket[63,64] ident[64,69] colon[69,70] ident[70,73] right-curly-bracket[73,74] right-curly-bracket[74,75] end=75
```

## parses: tree

```
Stylesheet[0,75]
  rules[0]: AtRule[0,36] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--m"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: Ident[18,24] value="screen"
    prelude[4]: Whitespace[24,25] value=" "
    prelude[5]: Ident[25,28] value="and"
    prelude[6]: Whitespace[28,29] value=" "
    prelude[7]: SimpleBlock[29,36] value="("
      value: Ident[30,35] value="hover"
  rules[1]: AtRule[37,75] name="media" name[38,43] block[61,75]
    prelude[0]: Whitespace[43,44] value=" "
    prelude[1]: SimpleBlock[44,49] value="("
      value: Ident[45,48] value="--m"
    prelude[2]: Whitespace[49,50] value=" "
    prelude[3]: Ident[50,53] value="and"
    prelude[4]: Whitespace[53,54] value=" "
    prelude[5]: SimpleBlock[54,61] value="("
      value: Ident[55,60] value="color"
    rules: QualifiedRule[62,74] block[63,74]
      prelude: Ident[62,63] value="a"
      declarations: Declaration[64,73] name="color" name[64,69] value[70,73]
        value: Ident[70,73] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --m screen and (hover);
@media (--m) and (color) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --m screen and (hover);@media (--m) and (color){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media screen and (hover) and (color){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --m screen and (hover);@media (--m) and (color){a{color:red}}
```
