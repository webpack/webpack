## tokenizes: tokens

```
length 7156559, sha256 e834b94b48e8092a
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,7] colon[7,8] number[8,9]integer right-curly-bracket[9,10] delim[10,11] ident[11,13] left-curly-bracket[13,14] ident[14,17] colon[17,18] number[18
…
537766] delim[537766,537767] ident[537767,537773] left-curly-bracket[537773,537774] ident[537774,537777] colon[537777,537778] number[537778,537779]integer right-curly-bracket[537779,537780] end=537780
```

## parses: tree

```
length 13167970, sha256 2bcde09881c8fbd7
Stylesheet[0,537780]
  rules[0]: QualifiedRule[0,10] block[2,10]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,9] name="--p0" name[3,7] valu
…
t[537767,537773] value="b19999"
    declarations: Declaration[537774,537779] name="top" name[537774,537777] value[537778,537779]
      value: Number[537778,537779] value=0 integer value[537778,537779]
```

## prints {"mode":"beautify"}: code

```
length 817780, sha256 cc3a5e920c680614
.a {
  --p0: 1;
}.b0 {
  top: 0;
}.a {
  --p1: 1;
}.b1 {
  top: 0;
}.a {
  --p2: 1;
}.b2 {
  top: 0;
}.a {
  --p3: 1;
}.b3 {
  top: 0;
}.a {
  --p4: 1;
}.b4 {
  top: 0;
}.a {
  --p5: 1;
}.b5 {
  top: 
…
19995: 1;
}.b19995 {
  top: 0;
}.a {
  --p19996: 1;
}.b19996 {
  top: 0;
}.a {
  --p19997: 1;
}.b19997 {
  top: 0;
}.a {
  --p19998: 1;
}.b19998 {
  top: 0;
}.a {
  --p19999: 1;
}.b19999 {
  top: 0;
}
```

## prints {"mode":"minify"}: code

```
length 537780, sha256 bb793884a73637b5
.a{--p0:1}.b0{top:0}.a{--p1:1}.b1{top:0}.a{--p2:1}.b2{top:0}.a{--p3:1}.b3{top:0}.a{--p4:1}.b4{top:0}.a{--p5:1}.b5{top:0}.a{--p6:1}.b6{top:0}.a{--p7:1}.b7{top:0}.a{--p8:1}.b8{top:0}.a{--p9:1}.b9{top:0}
…
p:0}.a{--p19993:1}.b19993{top:0}.a{--p19994:1}.b19994{top:0}.a{--p19995:1}.b19995{top:0}.a{--p19996:1}.b19996{top:0}.a{--p19997:1}.b19997{top:0}.a{--p19998:1}.b19998{top:0}.a{--p19999:1}.b19999{top:0}
```

## prints {"mode":"copy"}: code

```
length 537780, sha256 bb793884a73637b5
.a{--p0:1}.b0{top:0}.a{--p1:1}.b1{top:0}.a{--p2:1}.b2{top:0}.a{--p3:1}.b3{top:0}.a{--p4:1}.b4{top:0}.a{--p5:1}.b5{top:0}.a{--p6:1}.b6{top:0}.a{--p7:1}.b7{top:0}.a{--p8:1}.b8{top:0}.a{--p9:1}.b9{top:0}
…
p:0}.a{--p19993:1}.b19993{top:0}.a{--p19994:1}.b19994{top:0}.a{--p19995:1}.b19995{top:0}.a{--p19996:1}.b19996{top:0}.a{--p19997:1}.b19997{top:0}.a{--p19998:1}.b19998{top:0}.a{--p19999:1}.b19999{top:0}
```
