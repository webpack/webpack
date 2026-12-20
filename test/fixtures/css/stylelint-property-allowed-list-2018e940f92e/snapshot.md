## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,12] colon[12,13] whitespace[13,14] ident[14,20] semicolon[20,21] whitespace[21,22] ident[22,37] colon[37,38] whitespace[38,39] ident[39,44] semicolon[44,45] whitespace[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: QualifiedRule[0,47] block[2,47]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,20] name="overflow" name[4,12] value[14,20]
      value: Ident[14,20] value="hidden"
    declarations[1]: Declaration[22,44] name="background-size" name[22,37] value[39,44]
      value: Ident[39,44] value="cover"
```

## prints {"mode":"beautify"}: code

```
a {
  overflow: hidden;
  background-size: cover;
}

```

## prints {"mode":"minify"}: code

```
a{background-size:cover;overflow:hidden}
```

## prints {"mode":"copy"}: code

```
a { overflow: hidden; background-size: cover; }
```
