## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,22] right-parenthesis[22,23] whitespace[23,24] ident[24,27] whitespace[27,28] left-parenthesis[28,29] ident[29,30] colon[30,31] number[31,32]integer right-parenthesis[32,33] semicolon[33,34] at-keyword[34,40|35,40] whitespace[40,41] left-parenthesis[41,42] ident[42,45] right-parenthesis[45,46] left-curly-bracket[46,47] ident[47,48] left-curly-bracket[48,49] ident[49,54] colon[54,55] ident[55,58] right-curly-bracket[58,59] right-curly-bracket[59,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules[0]: AtRule[0,33] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--a"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: SimpleBlock[18,23] value="("
      value: Ident[19,22] value="--a"
    prelude[4]: Whitespace[23,24] value=" "
    prelude[5]: Ident[24,27] value="and"
    prelude[6]: Whitespace[27,28] value=" "
    prelude[7]: SimpleBlock[28,33] value="("
      value[0]: Ident[29,30] value="x"
      value[1]: Colon[30,31] value=":"
      value[2]: Number[31,32] value=1 integer value[31,32]
  rules[1]: AtRule[34,60] name="media" name[35,40] block[46,60]
    prelude[0]: Whitespace[40,41] value=" "
    prelude[1]: SimpleBlock[41,46] value="("
      value: Ident[42,45] value="--a"
    rules: QualifiedRule[47,59] block[48,59]
      prelude: Ident[47,48] value="a"
      declarations: Declaration[49,58] name="color" name[49,54] value[55,58]
        value: Ident[55,58] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --a (--a) and (x:1);
@media (--a) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --a (--a) and (x:1);@media (--a){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media (--a){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --a (--a) and (x:1);@media (--a){a{color:red}}
```
