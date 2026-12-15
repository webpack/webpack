## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] dimension[18,21|18,19|19,21]integer semicolon[21,22] at-keyword[22,28|23,28] whitespace[28,29] left-parenthesis[29,30] ident[30,33] right-parenthesis[33,34] whitespace[34,35] ident[35,38] whitespace[38,39] left-parenthesis[39,40] ident[40,45] right-parenthesis[45,46] left-curly-bracket[46,47] ident[47,48] left-curly-bracket[48,49] ident[49,54] colon[54,55] ident[55,58] right-curly-bracket[58,59] right-curly-bracket[59,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules[0]: AtRule[0,21] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--m"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: Dimension[18,21] name="px" value=1 integer name[19,21] value[18,19]
  rules[1]: AtRule[22,60] name="media" name[23,28] block[46,60]
    prelude[0]: Whitespace[28,29] value=" "
    prelude[1]: SimpleBlock[29,34] value="("
      value: Ident[30,33] value="--m"
    prelude[2]: Whitespace[34,35] value=" "
    prelude[3]: Ident[35,38] value="and"
    prelude[4]: Whitespace[38,39] value=" "
    prelude[5]: SimpleBlock[39,46] value="("
      value: Ident[40,45] value="hover"
    rules: QualifiedRule[47,59] block[48,59]
      prelude: Ident[47,48] value="a"
      declarations: Declaration[49,58] name="color" name[49,54] value[55,58]
        value: Ident[55,58] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --m 1px;
@media (--m) and (hover) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --m 1px;@media (--m) and (hover){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media (--m) and (hover){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --m 1px;@media (--m) and (hover){a{color:red}}
```
