## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,16] colon[16,17] whitespace[17,18] ident[18,21] whitespace[21,22] hash[22,26|23,26] semicolon[26,27] whitespace[27,28] ident[28,40] colon[40,41] whitespace[41,42] ident[42,46] whitespace[46,47] ident[47,52] semicolon[52,53] whitespace[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: QualifiedRule[0,55] block[2,55]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,26] name="border-color" name[4,16] value[18,26]
      value[0]: Ident[18,21] value="red"
      value[1]: Whitespace[21,22] value=" "
      value[2]: Hash[22,26] value="000" name[23,26]
    declarations[1]: Declaration[28,52] name="border-color" name[28,40] value[42,52]
      value[0]: Ident[42,46] value="blue"
      value[1]: Whitespace[46,47] value=" "
      value[2]: Ident[47,52] value="green"
```

## prints {"mode":"beautify"}: code

```
a {
  border-color: red #000;
  border-color: blue green;
}

```

## prints {"mode":"minify"}: code

```
a{border-color:red#000;border-color:blue green}
```

## prints {"mode":"copy"}: code

```
a { border-color: red #000; border-color: blue green; }
```
