## tokenizes: tokens

```
at-keyword[0,5|1,5] comment[5,13|7,11|5,7]/* left-curly-bracket[13,14] comment[14,22|16,20|14,16]/* ident[22,23] comment[23,31|25,29|23,25]/* colon[31,32] comment[32,40|34,38|32,34]/* ident[40,41] comment[41,49|43,47|41,43]/* right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: AtRule[0,50] name="test" name[1,5] block[13,50]
    declarations: Declaration[22,49] name="p" name[22,23] value[40,41]
      value: Ident[40,41] value="v"
```

## prints {"mode":"beautify"}: code

```
@test /*test*/ {
  /*test*/
  p/*test*/:/*test*/ v /*test*/;
}

```

## prints {"mode":"minify"}: code

```
@test{p:v}
```

## prints {"mode":"copy"}: code

```
@test/*test*/{/*test*/p/*test*/:/*test*/v/*test*/}
```
