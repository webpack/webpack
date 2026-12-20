## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] ident[22,25] semicolon[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[2,28]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,25] name="background-color" name[4,20] value[22,25]
      value: Ident[22,25] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  background-color: red;
}

```

## prints {"mode":"minify"}: code

```
a{background-color:red}
```

## prints {"mode":"copy"}: code

```
a { background-color: red; }
```
