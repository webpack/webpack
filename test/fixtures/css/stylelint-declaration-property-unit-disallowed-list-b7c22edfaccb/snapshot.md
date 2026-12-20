## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] comment[15,26|17,24|15,17]/* whitespace[26,27] dimension[27,33|27,30|30,33]number semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[2,36]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,33] name="font-size" name[4,13] value[27,33]
      value: Dimension[27,33] name="rem" value=1.2 name[30,33] value[27,30]
```

## prints {"mode":"beautify"}: code

```
a {
  font-size: /* 100px */ 1.2rem;
}

```

## prints {"mode":"minify"}: code

```
a{font-size:1.2rem}
```

## prints {"mode":"copy"}: code

```
a { font-size: /* 100px */ 1.2rem; }
```
