## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,11] whitespace[11,12] ident[12,18] left-curly-bracket[18,19] ident[19,20] left-curly-bracket[20,21] ident[21,22] colon[22,23] ident[23,24] right-curly-bracket[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: AtRule[0,26] name="media" name[1,6] block[18,26]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,11] value="ONLY"
    prelude[2]: Whitespace[11,12] value=" "
    prelude[3]: Ident[12,18] value="SCREEN"
    rules: QualifiedRule[19,25] block[20,25]
      prelude: Ident[19,20] value="a"
      declarations: Declaration[21,24] name="b" name[21,22] value[23,24]
        value: Ident[23,24] value="c"
```

## prints {"mode":"beautify"}: code

```
@media only screen {
  a {
    b: c;
  }
}

```

## prints {"mode":"minify"}: code

```
@media only screen{a{b:c}}
```

## prints {"mode":"copy"}: code

```
@media ONLY SCREEN{a{b:c}}
```
