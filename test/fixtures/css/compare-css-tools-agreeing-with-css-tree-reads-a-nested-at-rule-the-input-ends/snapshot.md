## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] at-keyword[3,9|4,9] whitespace[9,10] left-parenthesis[10,11] ident[11,12] right-parenthesis[12,13] left-curly-bracket[13,14] ident[14,17] colon[17,18] number[18,19]integer end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[2,19]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    rules: AtRule[3,19] name="media" name[4,9] block[13,19]
      prelude[0]: Whitespace[9,10] value=" "
      prelude[1]: SimpleBlock[10,13] value="("
        value: Ident[11,12] value="x"
      declarations: Declaration[14,19] name="top" name[14,17] value[18,19]
        value: Number[18,19] value=0 integer value[18,19]
```

## prints {"mode":"beautify"}: code

```
.a {
  @media (x) {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
.a{@media (x){top:0}}
```

## prints {"mode":"copy"}: code

```
.a{@media (x){top:0
```
