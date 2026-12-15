## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] ident[17,23] colon[23,24] whitespace[24,25] dimension[25,29|25,27|27,29]integer semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[15,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,14] value="before10rem"
    prelude[4]: Whitespace[14,15] value=" "
    declarations: Declaration[17,29] name="margin" name[17,23] value[25,29]
      value: Dimension[25,29] name="em" value=10 integer name[27,29] value[25,27]
```

## prints {"mode":"beautify"}: code

```
a::before10rem {
  margin: 10em;
}

```

## prints {"mode":"minify"}: code

```
a::before10rem{margin:10em}
```

## prints {"mode":"copy"}: code

```
a::before10rem { margin: 10em; }
```
