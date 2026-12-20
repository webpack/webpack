## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] ident[16,22] semicolon[22,23] whitespace[23,24] ident[24,29] colon[29,30] whitespace[30,31] ident[31,35] semicolon[35,36] whitespace[36,37] ident[37,47] colon[47,48] whitespace[48,49] ident[49,54] whitespace[54,55] delim[55,56] ident[56,65] semicolon[65,66] whitespace[66,67] right-curly-bracket[67,68] end=68
```

## parses: tree

```
Stylesheet[0,68]
  rules: QualifiedRule[0,68] block[2,68]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,22] name="background" name[4,14] value[16,22]
      value: Ident[16,22] value="orange"
    declarations[1]: Declaration[24,35] name="color" name[24,29] value[31,35]
      value: Ident[31,35] value="pink"
    declarations[2]: Declaration[37,65] name="background" important name[37,47] value[49,54]
      value: Ident[49,54] value="white"
```

## prints {"mode":"beautify"}: code

```
p {
  background: orange;
  color: pink;
  background: white !important;
}

```

## prints {"mode":"minify"}: code

```
p{color:pink;background:#fff!important}
```

## prints {"mode":"copy"}: code

```
p { background: orange; color: pink; background: white !important; }
```
