## tokenizes: tokens

```
length 15280, sha256 a94065d93a0312ba
comment[0,14|2,12|0,2]/* whitespace[14,15] comment[15,26|17,24|15,17]/* whitespace[26,27] delim[27,28] ident[28,29] colon[29,30] colon[30,31] ident[31,36] whitespace[36,37] left-curly-bracket[37,38] w
…
e[1378,1379] ident[1379,1385] colon[1385,1386] whitespace[1386,1387] dimension[1387,1391|1387,1389|1389,1391]integer whitespace[1391,1392] right-curly-bracket[1392,1393] whitespace[1393,1394] end=1394
```

## parses: tree

```
length 19837, sha256 10d2a64316648104
Stylesheet[14,1394]
  rules[0]: QualifiedRule[27,53] block[37,53]
    prelude[0]: Delim[27,28] value="."
    prelude[1]: Ident[28,29] value="u"
    prelude[2]: Colon[29,30] value=":"
    prelude[3]: C
…
77] value="red"
    declarations[1]: Declaration[1379,1392] name="margin" name[1379,1385] value[1387,1391]
      value: Dimension[1387,1391] name="px" value=39 integer name[1389,1391] value[1387,1389]
```

## prints {"mode":"beautify"}: code

```
length 1602, sha256 87d99ba05ae751a8
/*! license */
/* plain */
.u::after {
  content: "\ud800";
}
.r0 {
  color: red;
  margin: 0px;
}
.r1 {
  color: red;
  margin: 1px;
}
.r2 {
  color: red;
  margin: 2px;
}
.r3 {
  color: red;
  margi
…
x;
}
.r35 {
  color: red;
  margin: 35px;
}
.r36 {
  color: red;
  margin: 36px;
}
.r37 {
  color: red;
  margin: 37px;
}
.r38 {
  color: red;
  margin: 38px;
}
.r39 {
  color: red;
  margin: 39px;
}

```

## prints {"mode":"minify"}: code

```
length 1098, sha256 75870f53ce1b5bab
/*! license */.u:after{content:"\ud800"}.r0{color:red;margin:0}.r1{color:red;margin:1px}.r2{color:red;margin:2px}.r3{color:red;margin:3px}.r4{color:red;margin:4px}.r5{color:red;margin:5px}.r6{color:re
…
argin:32px}.r33{color:red;margin:33px}.r34{color:red;margin:34px}.r35{color:red;margin:35px}.r36{color:red;margin:36px}.r37{color:red;margin:37px}.r38{color:red;margin:38px}.r39{color:red;margin:39px}
```

## prints {"mode":"minify","transforms":{"comments":{"fixture":"keepLicense"}},"check":{"fixture":"check"}}: code

```
length 1093, sha256 08d8d40e54f123d7
/*! license */.u:after{content:"\ud800"}.r0{color:red;margin:0}.r1{color:red;margin:1px}.r2{color:red;margin:2px}.r3{color:red;margin:3px}.r4{color:red;margin:4px}.r5{color:red;margin:5px}.r6{color:red;mar
…
argin:32px}.r33{color:red;margin:33px}.r34{color:red;margin:34px}.r35{color:red;margin:35px}.r36{color:red;margin:36px}.r37{color:red;margin:37px}.r38{color:red;margin:38px}.r39{color:red;margin:39px}
```

## prints {"mode":"minify","transforms":{"comments":{"fixture":"keepLicense"}},"check":{"fixture":"check"}}: check

```
{"length":1093,"license":true,"declarations":0}
```

## prints {"mode":"minify","visit":{"fixture":"countDeclarations"},"check":{"fixture":"check"}}: code

```
length 1093, sha256 08d8d40e54f123d7
/*! license */.u:after{content:"\ud800"}.r0{color:red;margin:0}.r1{color:red;margin:1px}.r2{color:red;margin:2px}.r3{color:red;margin:3px}.r4{color:red;margin:4px}.r5{color:red;margin:5px}.r6{color:red;mar
…
argin:32px}.r33{color:red;margin:33px}.r34{color:red;margin:34px}.r35{color:red;margin:35px}.r36{color:red;margin:36px}.r37{color:red;margin:37px}.r38{color:red;margin:38px}.r39{color:red;margin:39px}
```

## prints {"mode":"minify","visit":{"fixture":"countDeclarations"},"check":{"fixture":"check"}}: check

```
{"length":1093,"license":true,"declarations":81}
```

## prints {"mode":"minify","visit":{"fixture":"countDeclarations"},"check":{"fixture":"check"}}: visits

```
#25 margin
#50 color
#75 margin
```

## prints {"visit":{"fixture":"countDeclarations"}}: visits

```
#25 margin
#50 color
#75 margin
```

## parses {"check":{"fixture":"lengths"}}: check

```
[19837,0]
```

## prints {"mode":"copy"}: code

```
length 1399, sha256 8696065b48b23271
/*! license */
/* plain */
.u::after { content: "\ud800" }
.r0 { color: red; margin: 0px }
.r1 { color: red; margin: 1px }
.r2 { color: red; margin: 2px }
.r3 { color: red; margin: 3px }
.r4 { color: 
…
 { color: red; margin: 34px }
.r35 { color: red; margin: 35px }
.r36 { color: red; margin: 36px }
.r37 { color: red; margin: 37px }
.r38 { color: red; margin: 38px }
.r39 { color: red; margin: 39px }

```
