## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,16] colon[16,17] whitespace[17,18] ident[18,21] whitespace[21,22] ident[22,28] semicolon[28,29] whitespace[29,30] ident[30,42] colon[42,43] whitespace[43,44] ident[44,49] semicolon[49,50] whitespace[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: QualifiedRule[0,52] block[2,52]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,28] name="border-color" name[4,16] value[18,28]
      value[0]: Ident[18,21] value="red"
      value[1]: Whitespace[21,22] value=" "
      value[2]: Ident[22,28] value="yellow"
    declarations[1]: Declaration[30,49] name="border-color" name[30,42] value[44,49]
      value: Ident[44,49] value="green"
```

## prints {"mode":"beautify"}: code

```
a {
  border-color: red yellow;
  border-color: green;
}

```

## prints {"mode":"minify"}: code

```
a{border-color:red#ff0;border-color:green}
```

## prints {"mode":"copy"}: code

```
a { border-color: red yellow; border-color: green; }
```
