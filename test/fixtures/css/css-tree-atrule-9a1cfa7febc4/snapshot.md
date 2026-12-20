## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,13] whitespace[13,14] comment[14,19|16,17|14,16]/* left-parenthesis[19,20] comment[20,25|22,23|20,22]/* ident[25,29] whitespace[29,30] colon[30,31] comment[31,36|33,34|31,33]/* number[36,37]integer comment[37,42|39,40|37,39]/* right-parenthesis[42,43] comment[43,48|45,46|43,45]/* left-curly-bracket[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: AtRule[0,50] name="supports" name[1,9] block[48,50]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,13] value="not"
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: SimpleBlock[19,43] value="("
      value[0]: Ident[25,29] value="flex"
      value[1]: Whitespace[29,30] value=" "
      value[2]: Colon[30,31] value=":"
      value[3]: Number[36,37] value=1 integer value[36,37]
```

## prints {"mode":"beautify"}: code

```
@supports not /*0*/(/*1*/ flex: /*3*/ 1 /*4*/)/*5*/ {
}

```

## prints {"mode":"copy"}: code

```
@supports not /*0*/(/*1*/flex :/*3*/1/*4*/)/*5*/{}
```
