## tokenizes: tokens

```
ident[0,1] whitespace[1,2] ident[2,3] comma[3,4] whitespace[4,5] ident[5,6] whitespace[6,7] ident[7,9] comma[9,10] whitespace[10,11] ident[11,12] whitespace[12,13] ident[13,16] whitespace[16,17] left-curly-bracket[17,18] whitespace[18,19] ident[19,24] colon[24,25] whitespace[25,26] ident[26,29] semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] whitespace[32,33] comment[33,92|35,90|33,35]/* whitespace[92,93] ident[93,94] comma[94,95] whitespace[95,96] comment[96,155|98,153|96,98]/* whitespace[155,156] ident[156,158] comma[158,159] whitespace[159,160] comment[160,219|162,217|160,162]/* whitespace[219,220] ident[220,223] whitespace[223,224] left-curly-bracket[224,225] whitespace[225,226] ident[226,231] colon[231,232] whitespace[232,233] ident[233,236] semicolon[236,237] whitespace[237,238] right-curly-bracket[238,239] end=239
```

## parses: tree

```
Stylesheet[0,239]
  rules[0]: QualifiedRule[0,32] block[17,32]
    prelude[0]: Ident[0,1] value="b"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Ident[2,3] value="a"
    prelude[3]: Comma[3,4] value=","
    prelude[4]: Whitespace[4,5] value=" "
    prelude[5]: Ident[5,6] value="b"
    prelude[6]: Whitespace[6,7] value=" "
    prelude[7]: Ident[7,9] value="aa"
    prelude[8]: Comma[9,10] value=","
    prelude[9]: Whitespace[10,11] value=" "
    prelude[10]: Ident[11,12] value="b"
    prelude[11]: Whitespace[12,13] value=" "
    prelude[12]: Ident[13,16] value="aaa"
    prelude[13]: Whitespace[16,17] value=" "
    declarations: Declaration[19,29] name="color" name[19,24] value[26,29]
      value: Ident[26,29] value="red"
  rules[1]: QualifiedRule[93,239] block[224,239]
    prelude[0]: Ident[93,94] value="a"
    prelude[1]: Comma[94,95] value=","
    prelude[2]: Whitespace[95,96] value=" "
    prelude[3]: Whitespace[155,156] value="\n"
    prelude[4]: Ident[156,158] value="aa"
    prelude[5]: Comma[158,159] value=","
    prelude[6]: Whitespace[159,160] value="\n"
    prelude[7]: Whitespace[219,220] value="\n"
    prelude[8]: Ident[220,223] value="aaa"
    prelude[9]: Whitespace[223,224] value="\n"
    declarations: Declaration[226,236] name="color" name[226,231] value[233,236]
      value: Ident[233,236] value="red"
```

## prints {"mode":"beautify"}: code

```
b a,
b aa,
b aaa {
  color: red;
}
/* stylelint-disable-next-line no-descending-specificity */
a, /* stylelint-disable-next-line no-descending-specificity */
aa,
/* stylelint-disable-next-line no-descending-specificity */
aaa {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a,aa,aaa,b a,b aa,b aaa{color:red}
```

## prints {"mode":"copy"}: code

```
b a, b aa, b aaa { color: red; }
/* stylelint-disable-next-line no-descending-specificity */
a, /* stylelint-disable-next-line no-descending-specificity */
aa,
/* stylelint-disable-next-line no-descending-specificity */
aaa
{ color: red; }
```
