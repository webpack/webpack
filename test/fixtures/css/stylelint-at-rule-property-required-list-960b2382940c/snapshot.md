## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] ident[13,24] colon[24,25] whitespace[25,26] string[26,32|27,31] semicolon[32,33] whitespace[33,34] ident[34,45] colon[45,46] whitespace[46,47] ident[47,53] whitespace[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: AtRule[0,55] name="font-face" name[1,10] block[11,55]
    prelude: Whitespace[10,11] value=" "
    declarations[0]: Declaration[13,32] name="font-family" name[13,24] value[26,32]
      value: String[26,32] value="Arvo" value[27,31]
    declarations[1]: Declaration[34,54] name="font-weight" name[34,45] value[47,53]
      value: Ident[47,53] value="normal"
```

## prints {"mode":"beautify"}: code

```
@font-face {
  font-family: "Arvo";
  font-weight: normal;
}

```

## prints {"mode":"minify"}: code

```
@font-face{font-family:Arvo;font-weight:400}
```

## prints {"mode":"copy"}: code

```
@font-face { font-family: 'Arvo'; font-weight: normal }
```
