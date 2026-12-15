## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] left-parenthesis[8,9] ident[9,10] whitespace[10,11] right-parenthesis[11,12] right-parenthesis[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] at-keyword[15,25|16,25] left-parenthesis[25,26] comment[26,30|28,28|26,28]/* right-parenthesis[30,31] left-curly-bracket[31,32] right-curly-bracket[32,33] at-keyword[33,42|34,42] left-parenthesis[42,43] right-parenthesis[43,44] ident[44,46] whitespace[46,47] function[47,49|47,48] whitespace[49,50] right-parenthesis[50,51] ident[51,53] whitespace[53,54] left-parenthesis[54,55] right-parenthesis[55,56] left-curly-bracket[56,57] right-curly-bracket[57,58] at-keyword[58,64|59,64] whitespace[64,65] left-parenthesis[65,66] function[66,68|66,67] whitespace[68,69] right-parenthesis[69,70] right-parenthesis[70,71] left-curly-bracket[71,72] right-curly-bracket[72,73] function[73,75|73,74] ident[75,76] comment[76,80|78,78|76,78]/* ident[80,81] right-parenthesis[81,82] left-curly-bracket[82,83] right-curly-bracket[83,84] end=84
```

## parses: tree

```
Stylesheet[0,84]
  rules[0]: AtRule[0,15] name="media" name[1,6] block[13,15]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,13] value="("
      value: SimpleBlock[8,12] value="("
        value[0]: Ident[9,10] value="a"
        value[1]: Whitespace[10,11] value=" "
  rules[1]: AtRule[15,33] name="container" name[16,25] block[31,33]
    prelude: SimpleBlock[25,31] value="("
  rules[2]: AtRule[33,58] name="supports" name[34,42] block[56,58]
    prelude[0]: SimpleBlock[42,44] value="("
    prelude[1]: Ident[44,46] value="or"
    prelude[2]: Whitespace[46,47] value=" "
    prelude[3]: Function[47,51] name="é" name[47,48]
      value: Whitespace[49,50] value=" "
    prelude[4]: Ident[51,53] value="or"
    prelude[5]: Whitespace[53,54] value=" "
    prelude[6]: SimpleBlock[54,56] value="("
  rules[3]: AtRule[58,73] name="media" name[59,64] block[71,73]
    prelude[0]: Whitespace[64,65] value=" "
    prelude[1]: SimpleBlock[65,71] value="("
      value: Function[66,70] name="é" name[66,67]
        value: Whitespace[68,69] value=" "
  rules[4]: QualifiedRule[73,84] block[82,84]
    prelude: Function[73,82] name="a" name[73,74]
      value[0]: Ident[75,76] value="a"
      value[1]: Ident[80,81] value="a"
```

## prints {"mode":"beautify"}: code

```
@media ((a )) {
}
@container (/**/) {
}
@supports () or é( ) or () {
}
@media (é( )) {
}
a(a/**/a) {
}

```

## prints {"mode":"copy"}: code

```
@media ((a )){}@container(/**/){}@supports()or é( )or (){}@media (é( )){}a(a/**/a){}
```
