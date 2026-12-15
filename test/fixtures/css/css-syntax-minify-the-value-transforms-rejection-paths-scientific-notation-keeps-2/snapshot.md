## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] colon[13,14] number[14,17]number right-parenthesis[17,18] left-curly-bracket[18,19] ident[19,20] left-curly-bracket[20,21] ident[21,22] colon[22,23] ident[23,24] right-curly-bracket[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: AtRule[0,26] name="media" name[1,6] block[18,26]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,18] value="("
      value[0]: Ident[8,13] value="color"
      value[1]: Colon[13,14] value=":"
      value[2]: Number[14,17] value=8 value[14,17]
    rules: QualifiedRule[19,25] block[20,25]
      prelude: Ident[19,20] value="a"
      declarations: Declaration[21,24] name="b" name[21,22] value[23,24]
        value: Ident[23,24] value="c"
```

## prints {"mode":"beautify"}: code

```
@media (color: 8.0) {
  a {
    b: c;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (color:8e0){a{b:c}}
```

## prints {"mode":"copy"}: code

```
@media (color:8e0){a{b:c}}
```
