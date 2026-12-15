## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,8] ident[8,13] colon[13,14] whitespace[14,15] ident[15,20] semicolon[20,21] whitespace[21,26] ident[26,36] colon[36,37] whitespace[37,38] ident[38,43] semicolon[43,44] whitespace[44,45] right-curly-bracket[45,46] whitespace[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: QualifiedRule[0,46] block[2,46]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[8,20] name="color" name[8,13] value[15,20]
      value: Ident[15,20] value="black"
    declarations[1]: Declaration[26,43] name="background" name[26,36] value[38,43]
      value: Ident[38,43] value="white"
```

## prints {"mode":"beautify"}: code

```
a {
  color: black;
  background: white;
}

```

## prints {"mode":"minify"}: code

```
a{color:#000;background:#fff}
```

## prints {"mode":"copy"}: code

```
a {
    color: black;
    background: white;
}

```
