## tokenizes: tokens

```
ident[0,1] comment[1,9|3,7|1,3]/* left-curly-bracket[9,10] comment[10,18|12,16|10,12]/* ident[18,20] comment[20,28|22,26|20,22]/* colon[28,29] comment[29,37|31,35|29,31]/* ident[37,39] comment[39,47|41,45|39,41]/* semicolon[47,48] comment[48,56|50,54|48,50]/* ident[56,58] comment[58,66|60,64|58,60]/* colon[66,67] comment[67,75|69,73|67,69]/* ident[75,77] comment[77,85|79,83|77,79]/* right-curly-bracket[85,86] end=86
```

## parses: tree

```
Stylesheet[0,86]
  rules: QualifiedRule[0,86] block[9,86]
    prelude: Ident[0,1] value="s"
    declarations[0]: Declaration[18,47] name="p0" name[18,20] value[37,39]
      value: Ident[37,39] value="v0"
    declarations[1]: Declaration[56,85] name="p1" name[56,58] value[75,77]
      value: Ident[75,77] value="v1"
```

## prints {"mode":"beautify"}: code

```
s/*test*/ {
  /*test*/
  p0/*test*/:/*test*/ v0 /*test*/; /*test*/
  p1/*test*/:/*test*/ v1 /*test*/;
}

```

## prints {"mode":"minify"}: code

```
s{p0:v0;p1:v1}
```

## prints {"mode":"copy"}: code

```
s/*test*/{/*test*/p0/*test*/:/*test*/v0/*test*/;/*test*/p1/*test*/:/*test*/v1/*test*/}
```
