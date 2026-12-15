## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] whitespace[13,14] left-curly-bracket[14,15] whitespace[15,16] ident[16,17] whitespace[17,18] left-curly-bracket[18,19] whitespace[19,20] ident[20,23] colon[23,24] whitespace[24,25] number[25,26]integer semicolon[26,27] whitespace[27,28] right-curly-bracket[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: AtRule[0,31] name="media" name[1,6] block[14,31]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    prelude[2]: Whitespace[13,14] value=" "
    rules: QualifiedRule[16,29] block[18,29]
      prelude[0]: Ident[16,17] value="a"
      prelude[1]: Whitespace[17,18] value=" "
      declarations: Declaration[20,26] name="foo" name[20,23] value[25,26]
        value: Number[25,26] value=1 integer value[25,26]
```

## prints {"mode":"beautify"}: code

```
@media screen {
  a {
    foo: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
@media screen{a{foo:1}}
```

## prints {"mode":"copy"}: code

```
@media screen { a { foo: 1; } }
```
