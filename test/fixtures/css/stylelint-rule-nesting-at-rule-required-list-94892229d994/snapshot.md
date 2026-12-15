## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] at-keyword[4,10|5,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] ident[13,18] colon[18,19] whitespace[19,20] ident[20,23] semicolon[23,24] whitespace[24,25] right-curly-bracket[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[2,28]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: AtRule[4,26] name="layer" name[5,10] block[11,26]
      prelude: Whitespace[10,11] value=" "
      declarations: Declaration[13,23] name="color" name[13,18] value[20,23]
        value: Ident[20,23] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  @layer {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
a{@layer{color:red}}
```

## prints {"mode":"copy"}: code

```
a { @layer { color: red; } }
```
