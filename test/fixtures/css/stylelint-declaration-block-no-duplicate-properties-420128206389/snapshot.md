## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,19] colon[19,20] whitespace[20,21] ident[21,34] whitespace[34,35] ident[35,40] semicolon[40,41] whitespace[41,42] ident[42,57] colon[57,58] whitespace[58,59] ident[59,72] whitespace[72,73] ident[73,84] semicolon[84,85] whitespace[85,86] right-curly-bracket[86,87] end=87
```

## parses: tree

```
Stylesheet[0,87]
  rules: QualifiedRule[0,87] block[2,87]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,40] name="scrollbar-color" name[4,19] value[21,40]
      value[0]: Ident[21,34] value="rebeccapurple"
      value[1]: Whitespace[34,35] value=" "
      value[2]: Ident[35,40] value="green"
    declarations[1]: Declaration[42,84] name="scrollbar-color" name[42,57] value[59,84]
      value[0]: Ident[59,72] value="rebeccapurple"
      value[1]: Whitespace[72,73] value=" "
      value[2]: Ident[73,84] value="transparent"
```

## prints {"mode":"beautify"}: code

```
a {
  scrollbar-color: rebeccapurple green;
  scrollbar-color: rebeccapurple transparent;
}

```

## prints {"mode":"minify"}: code

```
a{scrollbar-color:#639 green;scrollbar-color:#639#0000}
```

## prints {"mode":"copy"}: code

```
a { scrollbar-color: rebeccapurple green; scrollbar-color: rebeccapurple transparent; }
```
