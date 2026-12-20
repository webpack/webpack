## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] ident[22,26] semicolon[26,27] whitespace[27,28] ident[28,44] colon[44,45] whitespace[45,46] ident[46,52] semicolon[52,53] whitespace[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: QualifiedRule[0,55] block[2,55]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,26] name="background-color" name[4,20] value[22,26]
      value: Ident[22,26] value="pink"
    declarations[1]: Declaration[28,52] name="background-color" name[28,44] value[46,52]
      value: Ident[46,52] value="orange"
```

## prints {"mode":"beautify"}: code

```
p {
  background-color: pink;
  background-color: orange;
}

```

## prints {"mode":"minify"}: code

```
p{background-color:orange}
```

## prints {"mode":"copy"}: code

```
p { background-color: pink; background-color: orange; }
```
