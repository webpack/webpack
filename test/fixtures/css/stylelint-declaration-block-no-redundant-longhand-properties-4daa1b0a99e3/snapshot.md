## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] url[22,28|26,27] semicolon[28,29] whitespace[29,30] ident[30,49] colon[49,50] whitespace[50,51] number[51,52]integer whitespace[52,53] number[53,54]integer semicolon[54,55] whitespace[55,56] ident[56,71] colon[71,72] whitespace[72,73] ident[73,80] semicolon[80,81] whitespace[81,82] ident[82,99] colon[99,100] whitespace[100,101] ident[101,107] semicolon[107,108] whitespace[108,109] ident[109,126] colon[126,127] whitespace[127,128] ident[128,139] semicolon[139,140] whitespace[140,141] ident[141,156] colon[156,157] whitespace[157,158] ident[158,168] semicolon[168,169] whitespace[169,170] ident[170,191] colon[191,192] whitespace[192,193] ident[193,199] semicolon[199,200] whitespace[200,201] ident[201,217] colon[217,218] whitespace[218,219] ident[219,230] semicolon[230,231] whitespace[231,232] right-curly-bracket[232,233] end=233
```

## parses: tree

```
Stylesheet[0,233]
  rules: QualifiedRule[0,233] block[2,233]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,28] name="background-image" name[4,20] value[22,28]
      value: Url[22,28] value="x" value[26,27]
    declarations[1]: Declaration[30,54] name="background-position" name[30,49] value[51,54]
      value[0]: Number[51,52] value=0 integer value[51,52]
      value[1]: Whitespace[52,53] value=" "
      value[2]: Number[53,54] value=0 integer value[53,54]
    declarations[2]: Declaration[56,80] name="background-size" name[56,71] value[73,80]
      value: Ident[73,80] value="contain"
    declarations[3]: Declaration[82,107] name="background-repeat" name[82,99] value[101,107]
      value: Ident[101,107] value="repeat"
    declarations[4]: Declaration[109,139] name="background-origin" name[109,126] value[128,139]
      value: Ident[128,139] value="padding-box"
    declarations[5]: Declaration[141,168] name="background-clip" name[141,156] value[158,168]
      value: Ident[158,168] value="border-box"
    declarations[6]: Declaration[170,199] name="background-attachment" name[170,191] value[193,199]
      value: Ident[193,199] value="scroll"
    declarations[7]: Declaration[201,230] name="background-color" name[201,217] value[219,230]
      value: Ident[219,230] value="transparent"
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: url(x);
  background-position: 0 0;
  background-size: contain;
  background-repeat: repeat;
  background-origin: padding-box;
  background-clip: border-box;
  background-attachment: scroll;
  background-color: transparent;
}

```

## prints {"mode":"minify"}: code

```
a{background-image:url(x);background-position:0 0;background-size:contain;background-repeat:repeat;background-origin:padding-box;background-clip:border-box;background-attachment:scroll;background-color:#0000}
```

## prints {"mode":"copy"}: code

```
a { background-image: url(x); background-position: 0 0; background-size: contain; background-repeat: repeat; background-origin: padding-box; background-clip: border-box; background-attachment: scroll; background-color: transparent; }
```
