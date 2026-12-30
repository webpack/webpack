## tokenizes: tokens

```
length 3749448, sha256 ffd2570d4897e705
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] number[7,8]integer semicolon[8,9] ident[9,13] colon[13,14] number[14,15]integer semicolon[15,16] ident[16,20] colon[20,21] number[21,22]integer
…
92] ident[428892,428897] colon[428897,428898] ident[428898,428901] semicolon[428901,428902] ident[428902,428907] colon[428907,428908] ident[428908,428911] right-curly-bracket[428911,428912] end=428912
```

## parses: tree

```
length 7104706, sha256 880ba13e08b15142
Stylesheet[0,428912]
  rules: QualifiedRule[0,428912] block[1,428912]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,8] name="--p0" name[2,6] value[7,8]
      value: Number[7,8] 
…
1]
      value: Ident[428898,428901] value="red"
    declarations[40001]: Declaration[428902,428911] name="color" name[428902,428907] value[428908,428911]
      value: Ident[428908,428911] value="red"
```

## prints {"mode":"beautify"}: code

```
length 588924, sha256 1a122cf01562a8b5
a {
  --p0: 1;
  --p1: 1;
  --p2: 1;
  --p3: 1;
  --p4: 1;
  --p5: 1;
  --p6: 1;
  --p7: 1;
  --p8: 1;
  --p9: 1;
  --p10: 1;
  --p11: 1;
  --p12: 1;
  --p13: 1;
  --p14: 1;
  --p15: 1;
  --p16: 1;
  
…
: 1;
  --p39989: 1;
  --p39990: 1;
  --p39991: 1;
  --p39992: 1;
  --p39993: 1;
  --p39994: 1;
  --p39995: 1;
  --p39996: 1;
  --p39997: 1;
  --p39998: 1;
  --p39999: 1;
  color: red;
  color: red;
}

```

## prints {"mode":"minify"}: code

```
length 428902, sha256 5ea37372e92d2ad8
a{--p0:1;--p1:1;--p2:1;--p3:1;--p4:1;--p5:1;--p6:1;--p7:1;--p8:1;--p9:1;--p10:1;--p11:1;--p12:1;--p13:1;--p14:1;--p15:1;--p16:1;--p17:1;--p18:1;--p19:1;--p20:1;--p21:1;--p22:1;--p23:1;--p24:1;--p25:1;
…
:1;--p39983:1;--p39984:1;--p39985:1;--p39986:1;--p39987:1;--p39988:1;--p39989:1;--p39990:1;--p39991:1;--p39992:1;--p39993:1;--p39994:1;--p39995:1;--p39996:1;--p39997:1;--p39998:1;--p39999:1;color:red}
```

## prints {"mode":"copy"}: code

```
length 428912, sha256 935f1fa490011a25
a{--p0:1;--p1:1;--p2:1;--p3:1;--p4:1;--p5:1;--p6:1;--p7:1;--p8:1;--p9:1;--p10:1;--p11:1;--p12:1;--p13:1;--p14:1;--p15:1;--p16:1;--p17:1;--p18:1;--p19:1;--p20:1;--p21:1;--p22:1;--p23:1;--p24:1;--p25:1;
…
3:1;--p39984:1;--p39985:1;--p39986:1;--p39987:1;--p39988:1;--p39989:1;--p39990:1;--p39991:1;--p39992:1;--p39993:1;--p39994:1;--p39995:1;--p39996:1;--p39997:1;--p39998:1;--p39999:1;color:red;color:red}
```
