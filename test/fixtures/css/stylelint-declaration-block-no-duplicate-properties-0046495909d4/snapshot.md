## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] percentage[11,15|11,14]integer semicolon[15,16] whitespace[16,17] ident[17,22] colon[22,23] whitespace[23,24] ident[24,40] semicolon[40,41] whitespace[41,42] ident[42,48] colon[48,49] whitespace[49,50] dimension[50,54|50,52|52,54]integer semicolon[54,55] whitespace[55,56] right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules: QualifiedRule[0,57] block[2,57]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,15] name="width" name[4,9] value[11,15]
      value: Percentage[11,15] value=100 integer value[11,14]
    declarations[1]: Declaration[17,40] name="width" name[17,22] value[24,40]
      value: Ident[24,40] value="-moz-fit-content"
    declarations[2]: Declaration[42,54] name="height" name[42,48] value[50,54]
      value: Dimension[50,54] name="px" value=32 integer name[52,54] value[50,52]
```

## prints {"mode":"beautify"}: code

```
p {
  width: 100%;
  width: -moz-fit-content;
  height: 32px;
}

```

## prints {"mode":"minify"}: code

```
p{width:100%;width:-moz-fit-content;height:32px}
```

## prints {"mode":"copy"}: code

```
p { width: 100%; width: -moz-fit-content; height: 32px; }
```
