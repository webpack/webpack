## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,18] colon[18,19] whitespace[19,20] ident[20,23] semicolon[23,24] whitespace[24,25] ident[25,39] colon[39,40] whitespace[40,41] ident[41,46] semicolon[46,47] whitespace[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[2,49]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,23] name="animation-name" name[4,18] value[20,23]
      value: Ident[20,23] value="red"
    declarations[1]: Declaration[25,46] name="animation-name" name[25,39] value[41,46]
      value: Ident[41,46] value="black"
```

## prints {"mode":"beautify"}: code

```
p {
  animation-name: red;
  animation-name: black;
}

```

## prints {"mode":"minify"}: code

```
p{animation-name:red;animation-name:black}
```

## prints {"mode":"copy"}: code

```
p { animation-name: red; animation-name: black; }
```
