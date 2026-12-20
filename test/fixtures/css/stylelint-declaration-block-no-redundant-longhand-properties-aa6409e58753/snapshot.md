## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] ident[16,22] semicolon[22,23] whitespace[23,24] ident[24,36] colon[36,37] whitespace[37,38] ident[38,44] semicolon[44,45] whitespace[45,46] ident[46,57] colon[57,58] whitespace[58,59] ident[59,63] semicolon[63,64] whitespace[64,65] ident[65,74] colon[74,75] whitespace[75,76] dimension[76,80|76,78|78,80]number semicolon[80,81] whitespace[81,82] ident[82,93] colon[93,94] whitespace[94,95] ident[95,100] semicolon[100,101] whitespace[101,102] ident[102,113] colon[113,114] whitespace[114,115] number[115,118]number semicolon[118,119] whitespace[119,120] ident[120,132] colon[132,133] whitespace[133,134] ident[134,140] semicolon[140,141] whitespace[141,142] right-curly-bracket[142,143] end=143
```

## parses: tree

```
Stylesheet[0,143]
  rules: QualifiedRule[0,143] block[2,143]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,22] name="font-style" name[4,14] value[16,22]
      value: Ident[16,22] value="italic"
    declarations[1]: Declaration[24,44] name="font-variant" name[24,36] value[38,44]
      value: Ident[38,44] value="normal"
    declarations[2]: Declaration[46,63] name="font-weight" name[46,57] value[59,63]
      value: Ident[59,63] value="bold"
    declarations[3]: Declaration[65,80] name="font-size" name[65,74] value[76,80]
      value: Dimension[76,80] name="em" value=0.8 name[78,80] value[76,78]
    declarations[4]: Declaration[82,100] name="font-family" name[82,93] value[95,100]
      value: Ident[95,100] value="Arial"
    declarations[5]: Declaration[102,118] name="line-height" name[102,113] value[115,118]
      value: Number[115,118] value=1.2 value[115,118]
    declarations[6]: Declaration[120,140] name="font-stretch" name[120,132] value[134,140]
      value: Ident[134,140] value="normal"
```

## prints {"mode":"beautify"}: code

```
a {
  font-style: italic;
  font-variant: normal;
  font-weight: bold;
  font-size: 0.8em;
  font-family: Arial;
  line-height: 1.2;
  font-stretch: normal;
}

```

## prints {"mode":"minify"}: code

```
a{font-style:italic;font-variant:normal;font-weight:700;font-size:.8em;font-family:Arial;line-height:1.2;font-stretch:100%}
```

## prints {"mode":"copy"}: code

```
a { font-style: italic; font-variant: normal; font-weight: bold; font-size: .8em; font-family: Arial; line-height: 1.2; font-stretch: normal; }
```
