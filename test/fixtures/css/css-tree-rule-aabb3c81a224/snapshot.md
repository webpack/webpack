## tokenizes: tokens

```
ident[0,2] comment[2,10|4,8|2,4]/* comma[10,11] comment[11,19|13,17|11,13]/* ident[19,21] comment[21,29|23,27|21,23]/* left-curly-bracket[29,30] comment[30,38|32,36|30,32]/* ident[38,39] comment[39,47|41,45|39,41]/* colon[47,48] comment[48,56|50,54|48,50]/* ident[56,57] comment[57,65|59,63|57,59]/* right-curly-bracket[65,66] end=66
```

## parses: tree

```
Stylesheet[0,66]
  rules: QualifiedRule[0,66] block[29,66]
    prelude[0]: Ident[0,2] value="s0"
    prelude[1]: Comma[10,11] value=","
    prelude[2]: Ident[19,21] value="s1"
    declarations: Declaration[38,65] name="p" name[38,39] value[56,57]
      value: Ident[56,57] value="v"
```

## prints {"mode":"beautify"}: code

```
s0/*test*/,/*test*/s1/*test*/ {
  /*test*/
  p/*test*/:/*test*/ v /*test*/;
}

```

## prints {"mode":"minify"}: code

```
s0,s1{p:v}
```

## prints {"mode":"copy"}: code

```
s0/*test*/,/*test*/s1/*test*/{/*test*/p/*test*/:/*test*/v/*test*/}
```
