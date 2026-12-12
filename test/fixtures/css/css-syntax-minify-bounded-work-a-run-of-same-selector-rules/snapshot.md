## tokenizes: tokens

```
length 2789895, sha256 576d64c85c7af3d7
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,7] colon[7,8] number[8,9]integer right-curly-bracket[9,10] delim[10,11] ident[11,12] left-curly-bracket[12,13] ident[13,17] colon[17,18] number[18
…
212876] delim[212876,212877] ident[212877,212878] left-curly-bracket[212878,212879] ident[212879,212887] colon[212887,212888] number[212888,212889]integer right-curly-bracket[212889,212890] end=212890
```

## parses: tree

```
length 5164801, sha256 f210e82252fb9444
Stylesheet[0,212890]
  rules[0]: QualifiedRule[0,10] block[2,10]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,9] name="--p0" name[3,7] valu
…
t[212877,212878] value="a"
    declarations: Declaration[212879,212889] name="--p15999" name[212879,212887] value[212888,212889]
      value: Number[212888,212889] value=1 integer value[212888,212889]
```

## prints {"mode":"beautify"}: code

```
length 324890, sha256 f2065d757b8a776b
.a {
  --p0: 1;
}.a {
  --p1: 1;
}.a {
  --p2: 1;
}.a {
  --p3: 1;
}.a {
  --p4: 1;
}.a {
  --p5: 1;
}.a {
  --p6: 1;
}.a {
  --p7: 1;
}.a {
  --p8: 1;
}.a {
  --p9: 1;
}.a {
  --p10: 1;
}.a {
  --p11
…
15990: 1;
}.a {
  --p15991: 1;
}.a {
  --p15992: 1;
}.a {
  --p15993: 1;
}.a {
  --p15994: 1;
}.a {
  --p15995: 1;
}.a {
  --p15996: 1;
}.a {
  --p15997: 1;
}.a {
  --p15998: 1;
}.a {
  --p15999: 1;
}
```

## prints {"mode":"minify"}: code

```
length 165079, sha256 ede9de9663349803
.a{--p0:1;--p1:1;--p2:1;--p3:1;--p4:1;--p5:1;--p6:1;--p7:1;--p8:1;--p9:1;--p10:1;--p11:1;--p12:1;--p13:1;--p14:1;--p15:1;--p16:1;--p17:1;--p18:1;--p19:1;--p20:1;--p21:1;--p22:1;--p23:1;--p24:1;--p25:1
…
1;--p15982:1;--p15983:1;--p15984:1;--p15985:1;--p15986:1;--p15987:1;--p15988:1;--p15989:1;--p15990:1;--p15991:1;--p15992:1;--p15993:1;--p15994:1;--p15995:1;--p15996:1;--p15997:1;--p15998:1;--p15999:1}
```

## prints {"mode":"copy"}: code

```
length 212890, sha256 a1bdeec5aa280c50
.a{--p0:1}.a{--p1:1}.a{--p2:1}.a{--p3:1}.a{--p4:1}.a{--p5:1}.a{--p6:1}.a{--p7:1}.a{--p8:1}.a{--p9:1}.a{--p10:1}.a{--p11:1}.a{--p12:1}.a{--p13:1}.a{--p14:1}.a{--p15:1}.a{--p16:1}.a{--p17:1}.a{--p18:1}.
…
5:1}.a{--p15986:1}.a{--p15987:1}.a{--p15988:1}.a{--p15989:1}.a{--p15990:1}.a{--p15991:1}.a{--p15992:1}.a{--p15993:1}.a{--p15994:1}.a{--p15995:1}.a{--p15996:1}.a{--p15997:1}.a{--p15998:1}.a{--p15999:1}
```
