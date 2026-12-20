## tokenizes: tokens

```
at-keyword[0,7|1,7] comment[7,15|9,13|7,9]/* left-curly-bracket[15,16] comment[16,24|18,22|16,18]/* ident[24,25] comment[25,33|27,31|25,27]/* left-curly-bracket[33,34] comment[34,42|36,40|34,36]/* ident[42,43] comment[43,51|45,49|43,45]/* colon[51,52] comment[52,60|54,58|52,54]/* ident[60,61] comment[61,69|63,67|61,63]/* right-curly-bracket[69,70] comment[70,78|72,76|70,72]/* right-curly-bracket[78,79] end=79
```

## parses: tree

```
Stylesheet[0,79]
  rules: AtRule[0,79] name="atrule" name[1,7] block[15,79]
    rules: QualifiedRule[24,70] block[33,70]
      prelude: Ident[24,25] value="s"
      declarations: Declaration[42,69] name="p" name[42,43] value[60,61]
        value: Ident[60,61] value="v"
```

## prints {"mode":"beautify"}: code

```
@atrule /*test*/ {
  /*test*/
  s/*test*/ {
    /*test*/
    p/*test*/:/*test*/ v /*test*/;
  } /*test*/
}

```

## prints {"mode":"minify"}: code

```
@atrule{s{p:v}}
```

## prints {"mode":"copy"}: code

```
@atrule/*test*/{/*test*/s/*test*/{/*test*/p/*test*/:/*test*/v/*test*/}/*test*/}
```
