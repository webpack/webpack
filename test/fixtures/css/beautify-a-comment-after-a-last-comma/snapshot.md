## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] function[12,14|12,13] comma[14,15] comment[15,19|17,17|15,17]/* right-parenthesis[19,20] whitespace[20,21] right-curly-bracket[21,22] whitespace[22,23] ident[23,24] whitespace[24,25] left-curly-bracket[25,26] whitespace[26,27] ident[27,33] colon[33,34] whitespace[34,35] function[35,37|35,36] comma[37,38] comment[38,45|40,43|38,40]/* comma[45,46] right-parenthesis[46,47] whitespace[47,48] right-curly-bracket[48,49] whitespace[49,50] ident[50,51] whitespace[51,52] left-curly-bracket[52,53] whitespace[53,54] ident[54,60] colon[60,61] whitespace[61,62] function[62,64|62,63] ident[64,65] comma[65,66] comment[66,73|68,71|66,68]/* right-parenthesis[73,74] whitespace[74,75] right-curly-bracket[75,76] whitespace[76,77] ident[77,78] comma[78,79] comment[79,86|81,84|79,81]/* left-curly-bracket[86,87] whitespace[87,88] ident[88,93] colon[93,94] whitespace[94,95] ident[95,98] whitespace[98,99] right-curly-bracket[99,100] whitespace[100,101] ident[101,102] colon[102,103] function[103,106|103,105] ident[106,107] comma[107,108] comment[108,115|110,113|108,110]/* right-parenthesis[115,116] whitespace[116,117] left-curly-bracket[117,118] whitespace[118,119] ident[119,124] colon[124,125] whitespace[125,126] ident[126,129] whitespace[129,130] right-curly-bracket[130,131] whitespace[131,132] end=132
```

## parses: tree

```
Stylesheet[0,132]
  rules[0]: QualifiedRule[0,22] block[2,22]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,21] name="margin" name[4,10] value[12,20]
      value: Function[12,20] name="c" name[12,13]
        value: Comma[14,15] value=","
  rules[1]: QualifiedRule[23,49] block[25,49]
    prelude[0]: Ident[23,24] value="a"
    prelude[1]: Whitespace[24,25] value=" "
    declarations: Declaration[27,48] name="margin" name[27,33] value[35,47]
      value: Function[35,47] name="c" name[35,36]
        value[0]: Comma[37,38] value=","
        value[1]: Comma[45,46] value=","
  rules[2]: QualifiedRule[50,76] block[52,76]
    prelude[0]: Ident[50,51] value="a"
    prelude[1]: Whitespace[51,52] value=" "
    declarations: Declaration[54,75] name="margin" name[54,60] value[62,74]
      value: Function[62,74] name="c" name[62,63]
        value[0]: Ident[64,65] value="b"
        value[1]: Comma[65,66] value=","
  rules[3]: QualifiedRule[77,100] block[86,100]
    prelude[0]: Ident[77,78] value="a"
    prelude[1]: Comma[78,79] value=","
    declarations: Declaration[88,99] name="color" name[88,93] value[95,98]
      value: Ident[95,98] value="red"
  rules[4]: QualifiedRule[101,131] block[117,131]
    prelude[0]: Ident[101,102] value="a"
    prelude[1]: Colon[102,103] value=":"
    prelude[2]: Function[103,116] name="is" name[103,105]
      value[0]: Ident[106,107] value="b"
      value[1]: Comma[107,108] value=","
    prelude[3]: Whitespace[116,117] value=" "
    declarations: Declaration[119,130] name="color" name[119,124] value[126,129]
      value: Ident[126,129] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  margin: c(,/**/);
}
a {
  margin: c(,/* a */,);
}
a {
  margin: c(b, /* a */);
}
a, /* b */ {
  color: red;
}
a:is(b,/* c */) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a{margin:c(,)}a{margin:c(,,)}a{margin:c(b,)},a{color:red}a:is(b,){color:red}
```

## prints {"mode":"copy"}: code

```
a { margin: c(,/**/) }
a { margin: c(,/* a */,) }
a { margin: c(b,/* a */) }
a,/* b */{ color: red }
a:is(b,/* c */) { color: red }

```
