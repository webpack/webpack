## tokenizes: tokens

```
ident[0,2] comment[2,10|4,8|2,4]/* comma[10,11] comment[11,19|13,17|11,13]/* ident[19,21] comment[21,29|23,27|21,23]/* left-curly-bracket[29,30] comment[30,38|32,36|30,32]/* ident[38,40] comment[40,48|42,46|40,42]/* colon[48,49] comment[49,57|51,55|49,51]/* ident[57,59] comment[59,67|61,65|59,61]/* semicolon[67,68] comment[68,76|70,74|68,70]/* ident[76,78] comment[78,86|80,84|78,80]/* colon[86,87] comment[87,95|89,93|87,89]/* ident[95,97] comment[97,105|99,103|97,99]/* right-curly-bracket[105,106] end=106
```

## parses: tree

```
Stylesheet[0,106]
  rules: QualifiedRule[0,106] block[29,106]
    prelude[0]: Ident[0,2] value="s0"
    prelude[1]: Comma[10,11] value=","
    prelude[2]: Ident[19,21] value="s1"
    declarations[0]: Declaration[38,67] name="p0" name[38,40] value[57,59]
      value: Ident[57,59] value="v0"
    declarations[1]: Declaration[76,105] name="p1" name[76,78] value[95,97]
      value: Ident[95,97] value="v1"
```

## prints {"mode":"beautify"}: code

```
s0/*test*/,/*test*/s1/*test*/ {
  /*test*/
  p0/*test*/:/*test*/ v0 /*test*/; /*test*/
  p1/*test*/:/*test*/ v1 /*test*/;
}

```

## prints {"mode":"minify"}: code

```
s0,s1{p0:v0;p1:v1}
```

## prints {"mode":"copy"}: code

```
s0/*test*/,/*test*/s1/*test*/{/*test*/p0/*test*/:/*test*/v0/*test*/;/*test*/p1/*test*/:/*test*/v1/*test*/}
```
