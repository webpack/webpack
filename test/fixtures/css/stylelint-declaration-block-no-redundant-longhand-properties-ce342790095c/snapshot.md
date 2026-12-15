## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,21] colon[21,22] whitespace[22,23] ident[23,29] semicolon[29,30] whitespace[30,31] ident[31,52] colon[52,53] whitespace[53,54] ident[54,60] semicolon[60,61] whitespace[61,62] ident[62,81] colon[81,82] whitespace[82,83] percentage[83,85|83,84]integer whitespace[85,86] percentage[86,88|86,87]integer semicolon[88,89] whitespace[89,90] ident[90,106] colon[106,107] whitespace[107,108] ident[108,119] semicolon[119,120] whitespace[120,121] ident[121,137] colon[137,138] whitespace[138,139] ident[139,143] semicolon[143,144] whitespace[144,145] ident[145,160] colon[160,161] whitespace[161,162] ident[162,169] semicolon[169,170] whitespace[170,171] ident[171,188] colon[188,189] whitespace[189,190] ident[190,200] semicolon[200,201] whitespace[201,202] ident[202,217] colon[217,218] whitespace[218,219] ident[219,223] semicolon[223,224] whitespace[224,225] right-curly-bracket[225,226] end=226
```

## parses: tree

```
Stylesheet[0,226]
  rules: QualifiedRule[0,226] block[2,226]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,29] name="background-repeat" name[4,21] value[23,29]
      value: Ident[23,29] value="repeat"
    declarations[1]: Declaration[31,60] name="background-attachment" name[31,52] value[54,60]
      value: Ident[54,60] value="scroll"
    declarations[2]: Declaration[62,88] name="background-position" name[62,81] value[83,88]
      value[0]: Percentage[83,85] value=0 integer value[83,84]
      value[1]: Whitespace[85,86] value=" "
      value[2]: Percentage[86,88] value=0 integer value[86,87]
    declarations[3]: Declaration[90,119] name="background-color" name[90,106] value[108,119]
      value: Ident[108,119] value="transparent"
    declarations[4]: Declaration[121,143] name="background-image" name[121,137] value[139,143]
      value: Ident[139,143] value="none"
    declarations[5]: Declaration[145,169] name="background-size" name[145,160] value[162,169]
      value: Ident[162,169] value="contain"
    declarations[6]: Declaration[171,200] name="background-origin" name[171,188] value[190,200]
      value: Ident[190,200] value="border-box"
    declarations[7]: Declaration[202,223] name="background-clip" name[202,217] value[219,223]
      value: Ident[219,223] value="text"
```

## prints {"mode":"beautify"}: code

```
a {
  background-repeat: repeat;
  background-attachment: scroll;
  background-position: 0% 0%;
  background-color: transparent;
  background-image: none;
  background-size: contain;
  background-origin: border-box;
  background-clip: text;
}

```

## prints {"mode":"minify"}: code

```
a{background-repeat:repeat;background-attachment:scroll;background-position:0%0%;background-color:#0000;background-image:none;background-size:contain;background-origin:border-box;background-clip:text}
```

## prints {"mode":"copy"}: code

```
a { background-repeat: repeat; background-attachment: scroll; background-position: 0% 0%; background-color: transparent; background-image: none; background-size: contain; background-origin: border-box; background-clip: text; }
```
