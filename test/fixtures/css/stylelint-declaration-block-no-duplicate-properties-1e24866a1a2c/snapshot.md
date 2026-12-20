## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,19] colon[19,20] whitespace[20,21] ident[21,24] whitespace[24,25] ident[25,29] semicolon[29,30] whitespace[30,31] ident[31,46] colon[46,47] whitespace[47,48] ident[48,53] whitespace[53,54] ident[54,60] semicolon[60,61] whitespace[61,62] right-curly-bracket[62,63] end=63
```

## parses: tree

```
Stylesheet[0,63]
  rules: QualifiedRule[0,63] block[2,63]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,29] name="scrollbar-color" name[4,19] value[21,29]
      value[0]: Ident[21,24] value="red"
      value[1]: Whitespace[24,25] value=" "
      value[2]: Ident[25,29] value="blue"
    declarations[1]: Declaration[31,60] name="scrollbar-color" name[31,46] value[48,60]
      value[0]: Ident[48,53] value="green"
      value[1]: Whitespace[53,54] value=" "
      value[2]: Ident[54,60] value="yellow"
```

## prints {"mode":"beautify"}: code

```
a {
  scrollbar-color: red blue;
  scrollbar-color: green yellow;
}

```

## prints {"mode":"minify"}: code

```
a{scrollbar-color:red blue;scrollbar-color:green#ff0}
```

## prints {"mode":"copy"}: code

```
a { scrollbar-color: red blue; scrollbar-color: green yellow; }
```
