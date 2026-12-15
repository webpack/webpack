## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] dimension[18,21|18,19|19,21]integer semicolon[21,22] at-keyword[22,28|23,28] whitespace[28,29] left-parenthesis[29,30] ident[30,33] right-parenthesis[33,34] left-curly-bracket[34,35] ident[35,36] left-curly-bracket[36,37] ident[37,42] colon[42,43] ident[43,46] right-curly-bracket[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules[0]: AtRule[0,21] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--m"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: Dimension[18,21] name="px" value=1 integer name[19,21] value[18,19]
  rules[1]: AtRule[22,48] name="media" name[23,28] block[34,48]
    prelude[0]: Whitespace[28,29] value=" "
    prelude[1]: SimpleBlock[29,34] value="("
      value: Ident[30,33] value="--m"
    rules: QualifiedRule[35,47] block[36,47]
      prelude: Ident[35,36] value="a"
      declarations: Declaration[37,46] name="color" name[37,42] value[43,46]
        value: Ident[43,46] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --m 1px;
@media (--m) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --m 1px;@media (--m){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media 1px{a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --m 1px;@media (--m){a{color:red}}
```
