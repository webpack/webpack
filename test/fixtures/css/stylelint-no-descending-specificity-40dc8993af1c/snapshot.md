## tokenizes: tokens

```
ident[0,1] whitespace[1,2] ident[2,3] comma[3,4] whitespace[4,5] ident[5,6] whitespace[6,7] ident[7,9] comma[9,10] whitespace[10,11] ident[11,12] whitespace[12,13] ident[13,16] whitespace[16,17] left-curly-bracket[17,18] whitespace[18,19] ident[19,24] colon[24,25] whitespace[25,26] ident[26,29] semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] whitespace[32,33] comment[33,48|35,46|33,35]/* whitespace[48,49] ident[49,50] comma[50,51] whitespace[51,52] comment[52,67|54,65|52,54]/* whitespace[67,68] ident[68,70] comma[70,71] whitespace[71,72] comment[72,87|74,85|72,74]/* whitespace[87,88] ident[88,91] whitespace[91,92] left-curly-bracket[92,93] whitespace[93,94] ident[94,99] colon[99,100] whitespace[100,101] ident[101,104] semicolon[104,105] whitespace[105,106] right-curly-bracket[106,107] end=107
```

## parses: tree

```
Stylesheet[0,107]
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
  rules[1]: QualifiedRule[49,107] block[92,107]
    prelude[0]: Ident[49,50] value="a"
    prelude[1]: Comma[50,51] value=","
    prelude[2]: Whitespace[51,52] value=" "
    prelude[3]: Whitespace[67,68] value="\n"
    prelude[4]: Ident[68,70] value="aa"
    prelude[5]: Comma[70,71] value=","
    prelude[6]: Whitespace[71,72] value="\n"
    prelude[7]: Whitespace[87,88] value="\n"
    prelude[8]: Ident[88,91] value="aaa"
    prelude[9]: Whitespace[91,92] value="\n"
    declarations: Declaration[94,104] name="color" name[94,99] value[101,104]
      value: Ident[101,104] value="red"
```

## prints {"mode":"beautify"}: code

```
b a,
b aa,
b aaa {
  color: red;
}
/* a comment */
a, /* a comment */
aa,
/* a comment */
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
/* a comment */
a, /* a comment */
aa,
/* a comment */
aaa
{ color: red; }
```
