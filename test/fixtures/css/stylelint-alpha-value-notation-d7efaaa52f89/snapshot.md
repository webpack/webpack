## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,25] colon[25,26] whitespace[26,27] number[27,30]number whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[2,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,31] name="shape-image-threshold" name[4,25] value[27,30]
      value: Number[27,30] value=0.5 value[27,30]
```

## prints {"mode":"beautify"}: code

```
a {
  shape-image-threshold: 0.5;
}

```

## prints {"mode":"minify"}: code

```
a{shape-image-threshold:.5}
```

## prints {"mode":"copy"}: code

```
a { shape-image-threshold: 0.5 }
```
