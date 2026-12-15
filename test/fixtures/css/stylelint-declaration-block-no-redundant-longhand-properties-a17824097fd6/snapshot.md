## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,25] colon[25,26] whitespace[26,27] ident[27,33] semicolon[33,34] whitespace[34,35] ident[35,60] colon[60,61] whitespace[61,62] dimension[62,65|62,63|63,65]integer semicolon[65,66] whitespace[66,67] ident[67,88] colon[88,89] whitespace[89,90] ident[90,95] semicolon[95,96] whitespace[96,97] ident[97,117] colon[117,118] whitespace[118,119] ident[119,128] semicolon[128,129] whitespace[129,130] ident[130,151] colon[151,152] whitespace[152,153] dimension[153,156|153,154|154,156]integer semicolon[156,157] whitespace[157,158] right-curly-bracket[158,159] end=159
```

## parses: tree

```
Stylesheet[0,159]
  rules: QualifiedRule[0,159] block[2,159]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,33] name="text-decoration-color" name[4,25] value[27,33]
      value: Ident[27,33] value="purple"
    declarations[1]: Declaration[35,65] name="text-decoration-thickness" name[35,60] value[62,65]
      value: Dimension[62,65] name="px" value=1 integer name[63,65] value[62,63]
    declarations[2]: Declaration[67,95] name="text-decoration-style" name[67,88] value[90,95]
      value: Ident[90,95] value="solid"
    declarations[3]: Declaration[97,128] name="text-decoration-line" name[97,117] value[119,128]
      value: Ident[119,128] value="underline"
    declarations[4]: Declaration[130,156] name="text-decoration-width" name[130,151] value[153,156]
      value: Dimension[153,156] name="px" value=1 integer name[154,156] value[153,154]
```

## prints {"mode":"beautify"}: code

```
a {
  text-decoration-color: purple;
  text-decoration-thickness: 1px;
  text-decoration-style: solid;
  text-decoration-line: underline;
  text-decoration-width: 1px;
}

```

## prints {"mode":"minify"}: code

```
a{text-decoration:underline purple 1px;text-decoration-width:1px}
```

## prints {"mode":"copy"}: code

```
a { text-decoration-color: purple; text-decoration-thickness: 1px; text-decoration-style: solid; text-decoration-line: underline; text-decoration-width: 1px; }
```
