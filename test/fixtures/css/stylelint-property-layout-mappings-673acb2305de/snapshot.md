## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,26] colon[26,27] whitespace[27,28] number[28,29]integer semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[2,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,29] name="border-top-left-radius" name[4,26] value[28,29]
      value: Number[28,29] value=0 integer value[28,29]
```

## prints {"mode":"beautify"}: code

```
a {
  border-top-left-radius: 0;
}

```

## prints {"mode":"minify"}: code

```
a{border-top-left-radius:0}
```

## prints {"mode":"copy"}: code

```
a { border-top-left-radius: 0; }
```
