## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] url[22,28|26,27] comma[28,29] whitespace[29,30] url[30,36|34,35] semicolon[36,37] whitespace[37,38] ident[38,57] colon[57,58] whitespace[58,59] number[59,60]integer whitespace[60,61] number[61,62]integer comma[62,63] whitespace[63,64] dimension[64,67|64,65|65,67]integer whitespace[67,68] dimension[68,71|68,69|69,71]integer semicolon[71,72] whitespace[72,73] ident[73,88] colon[88,89] whitespace[89,90] ident[90,95] comma[95,96] whitespace[96,97] ident[97,104] semicolon[104,105] whitespace[105,106] ident[106,123] colon[123,124] whitespace[124,125] ident[125,134] comma[134,135] whitespace[135,136] ident[136,142] semicolon[142,143] whitespace[143,144] ident[144,161] colon[161,162] whitespace[162,163] ident[163,173] comma[173,174] whitespace[174,175] ident[175,186] semicolon[186,187] whitespace[187,188] ident[188,203] colon[203,204] whitespace[204,205] ident[205,209] comma[209,210] whitespace[210,211] ident[211,221] semicolon[221,222] whitespace[222,223] ident[223,244] colon[244,245] whitespace[245,246] ident[246,251] comma[251,252] whitespace[252,253] ident[253,259] semicolon[259,260] whitespace[260,261] ident[261,277] colon[277,278] whitespace[278,279] ident[279,282] semicolon[282,283] whitespace[283,284] right-curly-bracket[284,285] end=285
```

## parses: tree

```
Stylesheet[0,285]
  rules: QualifiedRule[0,285] block[2,285]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,36] name="background-image" name[4,20] value[22,36]
      value[0]: Url[22,28] value="a" value[26,27]
      value[1]: Comma[28,29] value=","
      value[2]: Whitespace[29,30] value=" "
      value[3]: Url[30,36] value="b" value[34,35]
    declarations[1]: Declaration[38,71] name="background-position" name[38,57] value[59,71]
      value[0]: Number[59,60] value=0 integer value[59,60]
      value[1]: Whitespace[60,61] value=" "
      value[2]: Number[61,62] value=0 integer value[61,62]
      value[3]: Comma[62,63] value=","
      value[4]: Whitespace[63,64] value=" "
      value[5]: Dimension[64,67] name="px" value=5 integer name[65,67] value[64,65]
      value[6]: Whitespace[67,68] value=" "
      value[7]: Dimension[68,71] name="px" value=5 integer name[69,71] value[68,69]
    declarations[2]: Declaration[73,104] name="background-size" name[73,88] value[90,104]
      value[0]: Ident[90,95] value="cover"
      value[1]: Comma[95,96] value=","
      value[2]: Whitespace[96,97] value=" "
      value[3]: Ident[97,104] value="contain"
    declarations[3]: Declaration[106,142] name="background-repeat" name[106,123] value[125,142]
      value[0]: Ident[125,134] value="no-repeat"
      value[1]: Comma[134,135] value=","
      value[2]: Whitespace[135,136] value=" "
      value[3]: Ident[136,142] value="repeat"
    declarations[4]: Declaration[144,186] name="background-origin" name[144,161] value[163,186]
      value[0]: Ident[163,173] value="border-box"
      value[1]: Comma[173,174] value=","
      value[2]: Whitespace[174,175] value=" "
      value[3]: Ident[175,186] value="padding-box"
    declarations[5]: Declaration[188,221] name="background-clip" name[188,203] value[205,221]
      value[0]: Ident[205,209] value="text"
      value[1]: Comma[209,210] value=","
      value[2]: Whitespace[210,211] value=" "
      value[3]: Ident[211,221] value="border-box"
    declarations[6]: Declaration[223,259] name="background-attachment" name[223,244] value[246,259]
      value[0]: Ident[246,251] value="fixed"
      value[1]: Comma[251,252] value=","
      value[2]: Whitespace[252,253] value=" "
      value[3]: Ident[253,259] value="scroll"
    declarations[7]: Declaration[261,282] name="background-color" name[261,277] value[279,282]
      value: Ident[279,282] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: url(a), url(b);
  background-position:
    0 0,
    5px 5px;
  background-size: cover, contain;
  background-repeat: no-repeat, repeat;
  background-origin: border-box, padding-box;
  background-clip: text, border-box;
  background-attachment: fixed, scroll;
  background-color: red;
}

```

## prints {"mode":"minify"}: code

```
a{background-image:url(a),url(b);background-position:0 0,5px 5px;background-size:cover,contain;background-repeat:no-repeat,repeat;background-origin:border-box,padding-box;background-clip:text,border-box;background-attachment:fixed,scroll;background-color:red}
```

## prints {"mode":"copy"}: code

```
a { background-image: url(a), url(b); background-position: 0 0, 5px 5px; background-size: cover, contain; background-repeat: no-repeat, repeat; background-origin: border-box, padding-box; background-clip: text, border-box; background-attachment: fixed, scroll; background-color: red; }
```
