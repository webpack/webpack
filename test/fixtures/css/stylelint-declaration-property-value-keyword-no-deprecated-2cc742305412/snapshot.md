## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,12] colon[12,13] whitespace[13,14] ident[14,20] whitespace[20,21] ident[21,28] semicolon[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,28] name="overflow" name[4,12] value[14,28]
      value[0]: Ident[14,20] value="hidden"
      value[1]: Whitespace[20,21] value=" "
      value[2]: Ident[21,28] value="overlay"
```

## prints {"mode":"beautify"}: code

```
a {
  overflow: hidden overlay;
}

```

## prints {"mode":"minify"}: code

```
a{overflow:hidden overlay}
```

## prints {"mode":"copy"}: code

```
a { overflow: hidden overlay; }
```
