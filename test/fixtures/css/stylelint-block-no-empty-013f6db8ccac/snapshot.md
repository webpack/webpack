## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] comment[4,13|6,11|4,6]/* whitespace[13,14] ident[14,19] colon[19,20] whitespace[20,21] ident[21,25] semicolon[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[2,28]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[14,25] name="color" name[14,19] value[21,25]
      value: Ident[21,25] value="pink"
```

## prints {"mode":"beautify"}: code

```
a {
  /* foo */
  color: pink;
}

```

## prints {"mode":"minify"}: code

```
a{color:pink}
```

## prints {"mode":"copy"}: code

```
a {
/* foo */
color: pink;
}
```
