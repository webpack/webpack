## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] ident[22,25] semicolon[25,26] whitespace[26,27] ident[27,43] colon[43,44] whitespace[44,45] ident[45,49] semicolon[49,50] whitespace[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: QualifiedRule[0,52] block[2,52]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,25] name="background-color" name[4,20] value[22,25]
      value: Ident[22,25] value="red"
    declarations[1]: Declaration[27,49] name="background-color" name[27,43] value[45,49]
      value: Ident[45,49] value="blue"
```

## prints {"mode":"beautify"}: code

```
p {
  background-color: red;
  background-color: blue;
}

```

## prints {"mode":"minify"}: code

```
p{background-color:blue}
```

## prints {"mode":"copy"}: code

```
p { background-color: red; background-color: blue; }
```
