## tokenizes: tokens

```
at-keyword[0,5|1,5] comment[5,13|7,11|5,7]/* ident[13,14] comment[14,22|16,20|14,16]/* comma[22,23] comment[23,31|25,29|23,25]/* ident[31,32] comment[32,40|34,38|32,34]/* whitespace[40,41] function[41,43|41,42] comment[43,51|45,49|43,45]/* number[51,52]integer comment[52,60|54,58|52,54]/* delim[60,61] comment[61,69|63,67|61,63]/* number[69,70]integer comment[70,78|72,76|70,72]/* right-parenthesis[78,79] comment[79,87|81,85|79,81]/* left-curly-bracket[87,88] comment[88,96|90,94|88,90]/* ident[96,97] comment[97,105|99,103|97,99]/* colon[105,106] comment[106,114|108,112|106,108]/* ident[114,115] comment[115,123|117,121|115,117]/* right-curly-bracket[123,124] end=124
```

## parses: tree

```
Stylesheet[0,124]
  rules: AtRule[0,124] name="test" name[1,5] block[87,124]
    prelude[0]: Ident[13,14] value="x"
    prelude[1]: Comma[22,23] value=","
    prelude[2]: Ident[31,32] value="y"
    prelude[3]: Whitespace[40,41] value=" "
    prelude[4]: Function[41,79] name="x" name[41,42]
      value[0]: Number[51,52] value=1 integer value[51,52]
      value[1]: Delim[60,61] value="+"
      value[2]: Number[69,70] value=2 integer value[69,70]
    declarations: Declaration[96,123] name="p" name[96,97] value[114,115]
      value: Ident[114,115] value="v"
```

## prints {"mode":"beautify"}: code

```
@test /*test*/x/*test*/,/*test*/y/*test*/ x(/*test*/1/*test*/+/*test*/2/*test*/)/*test*/ {
  /*test*/
  p/*test*/:/*test*/ v /*test*/;
}

```

## prints {"mode":"minify"}: code

```
@test x,y x(1+/**/2){p:v}
```

## prints {"mode":"copy"}: code

```
@test/*test*/x/*test*/,/*test*/y/*test*/ x(/*test*/1/*test*/+/*test*/2/*test*/)/*test*/{/*test*/p/*test*/:/*test*/v/*test*/}
```
