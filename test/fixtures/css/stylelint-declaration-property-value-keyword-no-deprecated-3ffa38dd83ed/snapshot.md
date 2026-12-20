## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,12] colon[12,13] whitespace[13,14] ident[14,21] semicolon[21,22] whitespace[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[2,24]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,21] name="overflow" name[4,12] value[14,21]
      value: Ident[14,21] value="overlay"
```

## prints {"mode":"beautify"}: code

```
a {
  overflow: overlay;
}

```

## prints {"mode":"minify"}: code

```
a{overflow:overlay}
```

## prints {"mode":"copy"}: code

```
a { overflow: overlay; }
```
