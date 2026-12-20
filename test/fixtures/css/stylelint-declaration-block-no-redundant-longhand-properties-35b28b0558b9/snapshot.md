## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,21] colon[21,22] whitespace[22,23] ident[23,29] semicolon[29,30] whitespace[30,31] ident[31,52] colon[52,53] whitespace[53,54] ident[54,60] semicolon[60,61] whitespace[61,62] ident[62,81] colon[81,82] whitespace[82,83] percentage[83,85|83,84]integer whitespace[85,86] percentage[86,88|86,87]integer semicolon[88,89] whitespace[89,90] ident[90,106] colon[106,107] whitespace[107,108] ident[108,119] semicolon[119,120] whitespace[120,121] ident[121,137] colon[137,138] whitespace[138,139] ident[139,143] semicolon[143,144] whitespace[144,145] ident[145,162] colon[162,163] whitespace[163,164] ident[164,174] semicolon[174,175] whitespace[175,176] ident[176,191] colon[191,192] whitespace[192,193] ident[193,197] semicolon[197,198] whitespace[198,199] right-curly-bracket[199,200] end=200
```

## parses: tree

```
Stylesheet[0,200]
  rules: QualifiedRule[0,200] block[2,200]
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
    declarations[5]: Declaration[145,174] name="background-origin" name[145,162] value[164,174]
      value: Ident[164,174] value="border-box"
    declarations[6]: Declaration[176,197] name="background-clip" name[176,191] value[193,197]
      value: Ident[193,197] value="text"
```

## prints {"mode":"beautify"}: code

```
a {
  background-repeat: repeat;
  background-attachment: scroll;
  background-position: 0% 0%;
  background-color: transparent;
  background-image: none;
  background-origin: border-box;
  background-clip: text;
}

```

## prints {"mode":"minify"}: code

```
a{background-repeat:repeat;background-attachment:scroll;background-position:0%0%;background-color:#0000;background-image:none;background-origin:border-box;background-clip:text}
```

## prints {"mode":"copy"}: code

```
a { background-repeat: repeat; background-attachment: scroll; background-position: 0% 0%; background-color: transparent; background-image: none; background-origin: border-box; background-clip: text; }
```
