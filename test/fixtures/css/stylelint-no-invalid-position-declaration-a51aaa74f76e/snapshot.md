## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,9] ident[9,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] ident[13,18] colon[18,19] whitespace[19,20] ident[20,23] semicolon[23,24] whitespace[24,25] right-curly-bracket[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: AtRule[0,28] name="layer" name[1,6] block[7,28]
    prelude: Whitespace[6,7] value=" "
    rules: QualifiedRule[9,26] block[11,26]
      prelude[0]: Ident[9,10] value="a"
      prelude[1]: Whitespace[10,11] value=" "
      declarations: Declaration[13,23] name="color" name[13,18] value[20,23]
        value: Ident[20,23] value="red"
```

## prints {"mode":"beautify"}: code

```
@layer {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer{a{color:red}}
```

## prints {"mode":"copy"}: code

```
@layer { a { color: red; } }
```
