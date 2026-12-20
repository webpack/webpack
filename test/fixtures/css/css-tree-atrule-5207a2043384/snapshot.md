## tokenizes: tokens

```
at-keyword[0,5|1,5] comment[5,13|7,11|5,7]/* ident[13,14] comment[14,22|16,20|14,16]/* whitespace[22,23] ident[23,24] comment[24,32|26,30|24,26]/* left-curly-bracket[32,33] comment[33,41|35,39|33,35]/* ident[41,42] comment[42,50|44,48|42,44]/* colon[50,51] comment[51,59|53,57|51,53]/* ident[59,60] comment[60,68|62,66|60,62]/* right-curly-bracket[68,69] end=69
```

## parses: tree

```
Stylesheet[0,69]
  rules: AtRule[0,69] name="test" name[1,5] block[32,69]
    prelude[0]: Ident[13,14] value="x"
    prelude[1]: Whitespace[22,23] value=" "
    prelude[2]: Ident[23,24] value="y"
    declarations: Declaration[41,68] name="p" name[41,42] value[59,60]
      value: Ident[59,60] value="v"
```

## prints {"mode":"beautify"}: code

```
@test /*test*/x/*test*/ y/*test*/ {
  /*test*/
  p/*test*/:/*test*/ v /*test*/;
}

```

## prints {"mode":"minify"}: code

```
@test x y{p:v}
```

## prints {"mode":"copy"}: code

```
@test/*test*/x/*test*/ y/*test*/{/*test*/p/*test*/:/*test*/v/*test*/}
```
