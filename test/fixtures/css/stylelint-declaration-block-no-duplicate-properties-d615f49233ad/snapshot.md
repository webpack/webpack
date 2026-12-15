## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,19] colon[19,20] whitespace[20,21] ident[21,24] whitespace[24,25] hash[25,29|26,29] semicolon[29,30] whitespace[30,31] ident[31,46] colon[46,47] whitespace[47,48] ident[48,52] semicolon[52,53] whitespace[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: QualifiedRule[0,55] block[2,55]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,29] name="scrollbar-color" name[4,19] value[21,29]
      value[0]: Ident[21,24] value="red"
      value[1]: Whitespace[24,25] value=" "
      value[2]: Hash[25,29] value="000" name[26,29]
    declarations[1]: Declaration[31,52] name="scrollbar-color" name[31,46] value[48,52]
      value: Ident[48,52] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  scrollbar-color: red #000;
  scrollbar-color: blue;
}

```

## prints {"mode":"minify"}: code

```
a{scrollbar-color:red#000;scrollbar-color:blue}
```

## prints {"mode":"copy"}: code

```
a { scrollbar-color: red #000; scrollbar-color: blue; }
```
