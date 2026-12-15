## tokenizes: tokens

```
ident[0,1] comment[1,9|3,7|1,3]/* left-curly-bracket[9,10] comment[10,18|12,16|10,12]/* ident[18,19] comment[19,27|21,25|19,21]/* colon[27,28] comment[28,36|30,34|28,30]/* ident[36,37] comment[37,45|39,43|37,39]/* right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[9,46]
    prelude: Ident[0,1] value="s"
    declarations: Declaration[18,45] name="p" name[18,19] value[36,37]
      value: Ident[36,37] value="v"
```

## prints {"mode":"beautify"}: code

```
s/*test*/ {
  /*test*/
  p/*test*/:/*test*/ v /*test*/;
}

```

## prints {"mode":"minify"}: code

```
s{p:v}
```

## prints {"mode":"copy"}: code

```
s/*test*/{/*test*/p/*test*/:/*test*/v/*test*/}
```
