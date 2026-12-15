## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] ident[16,22] semicolon[22,23] whitespace[23,24] ident[24,36] colon[36,37] whitespace[37,38] ident[38,44] semicolon[44,45] whitespace[45,46] ident[46,57] colon[57,58] whitespace[58,59] number[59,62]integer semicolon[62,63] whitespace[63,64] ident[64,76] colon[76,77] whitespace[77,78] ident[78,84] semicolon[84,85] whitespace[85,86] ident[86,95] colon[95,96] whitespace[96,97] dimension[97,101|97,99|99,101]integer semicolon[101,102] whitespace[102,103] ident[103,114] colon[114,115] whitespace[115,116] ident[116,122] semicolon[122,123] whitespace[123,124] ident[124,135] colon[135,136] whitespace[136,137] ident[137,142] semicolon[142,143] whitespace[143,144] right-curly-bracket[144,145] end=145
```

## parses: tree

```
Stylesheet[0,145]
  rules: QualifiedRule[0,145] block[2,145]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,22] name="font-style" name[4,14] value[16,22]
      value: Ident[16,22] value="normal"
    declarations[1]: Declaration[24,44] name="font-variant" name[24,36] value[38,44]
      value: Ident[38,44] value="normal"
    declarations[2]: Declaration[46,62] name="font-weight" name[46,57] value[59,62]
      value: Number[59,62] value=400 integer value[59,62]
    declarations[3]: Declaration[64,84] name="font-stretch" name[64,76] value[78,84]
      value: Ident[78,84] value="normal"
    declarations[4]: Declaration[86,101] name="font-size" name[86,95] value[97,101]
      value: Dimension[97,101] name="px" value=16 integer name[99,101] value[97,99]
    declarations[5]: Declaration[103,122] name="line-height" name[103,114] value[116,122]
      value: Ident[116,122] value="normal"
    declarations[6]: Declaration[124,142] name="font-family" name[124,135] value[137,142]
      value: Ident[137,142] value="serif"
```

## prints {"mode":"beautify"}: code

```
a {
  font-style: normal;
  font-variant: normal;
  font-weight: 400;
  font-stretch: normal;
  font-size: 16px;
  line-height: normal;
  font-family: serif;
}

```

## prints {"mode":"minify"}: code

```
a{font-style:normal;font-variant:normal;font-weight:400;font-stretch:100%;font-size:16px;line-height:normal;font-family:serif}
```

## prints {"mode":"copy"}: code

```
a { font-style: normal; font-variant: normal; font-weight: 400; font-stretch: normal; font-size: 16px; line-height: normal; font-family: serif; }
```
