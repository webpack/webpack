## tokenizes: tokens

```
length 3057007, sha256 4a50d720ec8bd2f4
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] number[9,10]integer semicolon[10,11] ident[11,13] colon[13,14] number[14,15]integer semicolon[15,16] ident[16,18] colon[18,19] number[19,20]int
…
umber[285899,285900]integer semicolon[285900,285901] ident[285901,285911] colon[285911,285912] dimension[285912,285915|285912,285913|285913,285915]integer right-curly-bracket[285915,285916] end=285916
```

## parses: tree

```
length 5746186, sha256 6c1c520a970863d2
Stylesheet[0,285916]
  rules: QualifiedRule[0,285916] block[1,285916]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,10] name="margin" name[2,8] value[9,10]
      value: Number[9
…
s[33001]: Declaration[285901,285915] name="margin-top" name[285901,285911] value[285912,285915]
      value: Dimension[285912,285915] name="px" value=1 integer name[285913,285915] value[285912,285913]
```

## prints {"mode":"beautify"}: code

```
length 417927, sha256 933b938d9307fea6
a {
  margin: 0;
  x0: 1;
  x1: 1;
  x2: 1;
  x3: 1;
  x4: 1;
  x5: 1;
  x6: 1;
  x7: 1;
  x8: 1;
  x9: 1;
  x10: 1;
  x11: 1;
  x12: 1;
  x13: 1;
  x14: 1;
  x15: 1;
  x16: 1;
  x17: 1;
  x18: 1;
  x
…
x32986: 1;
  x32987: 1;
  x32988: 1;
  x32989: 1;
  x32990: 1;
  x32991: 1;
  x32992: 1;
  x32993: 1;
  x32994: 1;
  x32995: 1;
  x32996: 1;
  x32997: 1;
  x32998: 1;
  x32999: 1;
  margin-top: 1px;
}
```

## prints {"mode":"minify"}: code

```
length 285907, sha256 d6d94e9d7c3c6112
a{margin:1px 0 0;x0:1;x1:1;x2:1;x3:1;x4:1;x5:1;x6:1;x7:1;x8:1;x9:1;x10:1;x11:1;x12:1;x13:1;x14:1;x15:1;x16:1;x17:1;x18:1;x19:1;x20:1;x21:1;x22:1;x23:1;x24:1;x25:1;x26:1;x27:1;x28:1;x29:1;x30:1;x31:1;x
…
1;x32978:1;x32979:1;x32980:1;x32981:1;x32982:1;x32983:1;x32984:1;x32985:1;x32986:1;x32987:1;x32988:1;x32989:1;x32990:1;x32991:1;x32992:1;x32993:1;x32994:1;x32995:1;x32996:1;x32997:1;x32998:1;x32999:1}
```

## prints {"mode":"copy"}: code

```
length 285916, sha256 3392c7ed995ce087
a{margin:0;x0:1;x1:1;x2:1;x3:1;x4:1;x5:1;x6:1;x7:1;x8:1;x9:1;x10:1;x11:1;x12:1;x13:1;x14:1;x15:1;x16:1;x17:1;x18:1;x19:1;x20:1;x21:1;x22:1;x23:1;x24:1;x25:1;x26:1;x27:1;x28:1;x29:1;x30:1;x31:1;x32:1;x
…
79:1;x32980:1;x32981:1;x32982:1;x32983:1;x32984:1;x32985:1;x32986:1;x32987:1;x32988:1;x32989:1;x32990:1;x32991:1;x32992:1;x32993:1;x32994:1;x32995:1;x32996:1;x32997:1;x32998:1;x32999:1;margin-top:1px}
```
