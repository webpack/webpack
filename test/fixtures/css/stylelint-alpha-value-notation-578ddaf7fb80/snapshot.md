## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,25] colon[25,26] whitespace[26,27] number[27,29]number whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,30] name="shape-image-threshold" name[4,25] value[27,29]
      value: Number[27,29] value=0.5 value[27,29]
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
a { shape-image-threshold: .5 }
```
