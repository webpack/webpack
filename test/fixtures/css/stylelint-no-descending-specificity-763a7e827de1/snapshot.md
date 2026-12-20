## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] whitespace[9,10] ident[10,13] whitespace[13,14] right-curly-bracket[14,15] whitespace[15,16] comment[16,31|18,29|16,18]/* whitespace[31,32] ident[32,33] colon[33,34] ident[34,39] whitespace[39,40] left-curly-bracket[40,41] whitespace[41,42] ident[42,47] colon[47,48] whitespace[48,49] ident[49,52] semicolon[52,53] whitespace[53,54] right-curly-bracket[54,55] whitespace[55,56] ident[56,57] whitespace[57,58] left-curly-bracket[58,59] whitespace[59,60] ident[60,65] colon[65,66] whitespace[66,67] ident[67,70] semicolon[70,71] whitespace[71,72] right-curly-bracket[72,73] whitespace[73,74] comment[74,89|76,87|74,76]/* whitespace[89,90] ident[90,91] whitespace[91,92] left-curly-bracket[92,93] whitespace[93,94] ident[94,99] colon[99,100] whitespace[100,101] ident[101,104] semicolon[104,105] whitespace[105,106] right-curly-bracket[106,107] end=107
```

## parses: tree

```
Stylesheet[0,107]
  rules[0]: QualifiedRule[0,15] block[2,15]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[3,14] name="color" name[3,8] value[10,13]
      value: Ident[10,13] value="red"
  rules[1]: QualifiedRule[32,55] block[40,55]
    prelude[0]: Ident[32,33] value="b"
    prelude[1]: Colon[33,34] value=":"
    prelude[2]: Ident[34,39] value="hover"
    prelude[3]: Whitespace[39,40] value=" "
    declarations: Declaration[42,52] name="color" name[42,47] value[49,52]
      value: Ident[49,52] value="red"
  rules[2]: QualifiedRule[56,73] block[58,73]
    prelude[0]: Ident[56,57] value="c"
    prelude[1]: Whitespace[57,58] value=" "
    declarations: Declaration[60,70] name="color" name[60,65] value[67,70]
      value: Ident[67,70] value="red"
  rules[3]: QualifiedRule[90,107] block[92,107]
    prelude[0]: Ident[90,91] value="b"
    prelude[1]: Whitespace[91,92] value=" "
    declarations: Declaration[94,104] name="color" name[94,99] value[101,104]
      value: Ident[101,104] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
}
/* a comment */
b:hover {
  color: red;
}
c {
  color: red;
}
/* b comment */
b {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a,b,b:hover,c{color:red}
```

## prints {"mode":"copy"}: code

```
a {color: red }
/* a comment */
b:hover { color: red; }
c { color: red; }
/* b comment */
b { color: red; }
```
