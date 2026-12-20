## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,20] colon[20,21] number[21,33]number delim[33,34] number[34,35]integer right-parenthesis[35,36] left-curly-bracket[36,37] ident[37,38] left-curly-bracket[38,39] ident[39,42] colon[42,43] number[43,44]integer right-curly-bracket[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: AtRule[0,46] name="media" name[1,6] block[36,46]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,36] value="("
      value[0]: Ident[8,20] value="aspect-ratio"
      value[1]: Colon[20,21] value=":"
      value[2]: Number[21,33] value=1.4285714286 value[21,33]
      value[3]: Delim[33,34] value="/"
      value[4]: Number[34,35] value=1 integer value[34,35]
    rules: QualifiedRule[37,45] block[38,45]
      prelude: Ident[37,38] value="a"
      declarations: Declaration[39,44] name="top" name[39,42] value[43,44]
        value: Number[43,44] value=0 integer value[43,44]
```

## prints {"mode":"beautify"}: code

```
@media (aspect-ratio: 1.4285714286/1) {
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
@media (aspect-ratio:1.4285714286/1){a{top:0}}
```
