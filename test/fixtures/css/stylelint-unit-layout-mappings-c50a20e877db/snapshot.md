## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,19] colon[19,20] whitespace[20,21] dimension[21,25|21,22|22,25]integer semicolon[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[2,28]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,25] name="min-inline-size" name[4,19] value[21,25]
      value: Dimension[21,25] name="cqw" value=0 integer name[22,25] value[21,22]
```

## prints {"mode":"beautify"}: code

```
a {
  min-inline-size: 0cqw;
}

```

## prints {"mode":"minify"}: code

```
a{min-inline-size:0}
```

## prints {"mode":"copy"}: code

```
a { min-inline-size: 0cqw; }
```
