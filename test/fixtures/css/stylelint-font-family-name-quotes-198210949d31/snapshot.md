## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] string[17,24|18,23] comma[24,25] whitespace[25,26] string[26,33|27,32] comma[33,34] whitespace[34,35] ident[35,42] semicolon[42,43] whitespace[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[2,45]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,42] name="font-family" name[4,15] value[17,42]
      value[0]: String[17,24] value="Times" value[18,23]
      value[1]: Comma[24,25] value=","
      value[2]: Whitespace[25,26] value=" "
      value[3]: String[26,33] value="Arial" value[27,32]
      value[4]: Comma[33,34] value=","
      value[5]: Whitespace[34,35] value=" "
      value[6]: Ident[35,42] value="fantasy"
```

## prints {"mode":"beautify"}: code

```
a {
  font-family: "Times", "Arial", fantasy;
}

```

## prints {"mode":"minify"}: code

```
a{font-family:Times,Arial,fantasy}
```

## prints {"mode":"copy"}: code

```
a { font-family: "Times", "Arial", fantasy; }
```
