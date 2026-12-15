## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] ident[22,26] semicolon[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[2,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,26] name="background-image" name[4,20] value[22,26]
      value: Ident[22,26] value="none"
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: none;
}

```

## prints {"mode":"minify"}: code

```
a{background-image:none}
```

## prints {"mode":"copy"}: code

```
a { background-image: none; }
```
