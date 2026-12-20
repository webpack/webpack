## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] ident[18,24] comma[24,25] left-parenthesis[25,26] ident[26,31] right-parenthesis[31,32] semicolon[32,33] at-keyword[33,39|34,39] whitespace[39,40] left-parenthesis[40,41] ident[41,44] right-parenthesis[44,45] whitespace[45,46] ident[46,49] whitespace[49,50] left-parenthesis[50,51] ident[51,56] right-parenthesis[56,57] left-curly-bracket[57,58] ident[58,59] left-curly-bracket[59,60] ident[60,65] colon[65,66] ident[66,69] right-curly-bracket[69,70] right-curly-bracket[70,71] end=71
```

## parses: tree

```
Stylesheet[0,71]
  rules[0]: AtRule[0,32] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--m"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: Ident[18,24] value="screen"
    prelude[4]: Comma[24,25] value=","
    prelude[5]: SimpleBlock[25,32] value="("
      value: Ident[26,31] value="hover"
  rules[1]: AtRule[33,71] name="media" name[34,39] block[57,71]
    prelude[0]: Whitespace[39,40] value=" "
    prelude[1]: SimpleBlock[40,45] value="("
      value: Ident[41,44] value="--m"
    prelude[2]: Whitespace[45,46] value=" "
    prelude[3]: Ident[46,49] value="and"
    prelude[4]: Whitespace[49,50] value=" "
    prelude[5]: SimpleBlock[50,57] value="("
      value: Ident[51,56] value="color"
    rules: QualifiedRule[58,70] block[59,70]
      prelude: Ident[58,59] value="a"
      declarations: Declaration[60,69] name="color" name[60,65] value[66,69]
        value: Ident[66,69] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --m screen, (hover);
@media (--m) and (color) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --m screen,(hover);@media (--m) and (color){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media screen and (color),(hover) and (color){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --m screen,(hover);@media (--m) and (color){a{color:red}}
```
