## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,20] colon[20,21] number[21,31]number delim[31,32] number[32,33]integer right-parenthesis[33,34] left-curly-bracket[34,35] ident[35,36] left-curly-bracket[36,37] ident[37,40] colon[40,41] number[41,42]integer right-curly-bracket[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: AtRule[0,44] name="media" name[1,6] block[34,44]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,34] value="("
      value[0]: Ident[8,20] value="aspect-ratio"
      value[1]: Colon[20,21] value=":"
      value[2]: Number[21,31] value=1.42857143 value[21,31]
      value[3]: Delim[31,32] value="/"
      value[4]: Number[32,33] value=1 integer value[32,33]
    rules: QualifiedRule[35,43] block[36,43]
      prelude: Ident[35,36] value="a"
      declarations: Declaration[37,42] name="top" name[37,40] value[41,42]
        value: Number[41,42] value=0 integer value[41,42]
```

## prints {"mode":"beautify"}: code

```
@media (aspect-ratio: 1.42857143/1) {
  a {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (aspect-ratio:1.42857143/1){a{top:0}}
```

## prints {"mode":"copy"}: code

```
@media (aspect-ratio:1.42857143/1){a{top:0}}
```
