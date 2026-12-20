## tokenizes: tokens

```
at-keyword[0,7|1,7] comment[7,15|9,13|7,9]/* ident[15,16] comment[16,24|18,22|16,18]/* comma[24,25] comment[25,33|27,31|25,27]/* ident[33,34] comment[34,42|36,40|34,36]/* whitespace[42,43] function[43,45|43,44] comment[45,53|47,51|45,47]/* number[53,54]integer comment[54,62|56,60|54,56]/* delim[62,63] comment[63,71|65,69|63,65]/* number[71,72]integer comment[72,80|74,78|72,74]/* right-parenthesis[80,81] comment[81,89|83,87|81,83]/* left-curly-bracket[89,90] comment[90,98|92,96|90,92]/* ident[98,99] comment[99,107|101,105|99,101]/* left-curly-bracket[107,108] comment[108,116|110,114|108,110]/* ident[116,117] comment[117,125|119,123|117,119]/* colon[125,126] comment[126,134|128,132|126,128]/* ident[134,135] comment[135,143|137,141|135,137]/* right-curly-bracket[143,144] comment[144,152|146,150|144,146]/* right-curly-bracket[152,153] end=153
```

## parses: tree

```
Stylesheet[0,153]
  rules: AtRule[0,153] name="atrule" name[1,7] block[89,153]
    prelude[0]: Ident[15,16] value="x"
    prelude[1]: Comma[24,25] value=","
    prelude[2]: Ident[33,34] value="y"
    prelude[3]: Whitespace[42,43] value=" "
    prelude[4]: Function[43,81] name="f" name[43,44]
      value[0]: Number[53,54] value=1 integer value[53,54]
      value[1]: Delim[62,63] value="+"
      value[2]: Number[71,72] value=2 integer value[71,72]
    rules: QualifiedRule[98,144] block[107,144]
      prelude: Ident[98,99] value="s"
      declarations: Declaration[116,143] name="p" name[116,117] value[134,135]
        value: Ident[134,135] value="v"
```

## prints {"mode":"beautify"}: code

```
@atrule /*test*/x/*test*/,/*test*/y/*test*/ f(/*test*/1/*test*/+/*test*/2/*test*/)/*test*/ {
  /*test*/
  s/*test*/ {
    /*test*/
    p/*test*/:/*test*/ v /*test*/;
  } /*test*/
}

```

## prints {"mode":"minify"}: code

```
@atrule x,y f(1+/**/2){s{p:v}}
```

## prints {"mode":"copy"}: code

```
@atrule/*test*/x/*test*/,/*test*/y/*test*/ f(/*test*/1/*test*/+/*test*/2/*test*/)/*test*/{/*test*/s/*test*/{/*test*/p/*test*/:/*test*/v/*test*/}/*test*/}
```
