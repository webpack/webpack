## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] ident[10,22] semicolon[22,23] ident[23,30] colon[30,31] ident[31,35] semicolon[35,36] ident[36,47] colon[47,48] ident[48,52] semicolon[52,53] ident[53,58] colon[58,59] function[59,63|59,62] percentage[63,66|63,65]integer whitespace[66,67] number[67,69]integer whitespace[69,70] number[70,72]integer right-parenthesis[72,73] right-curly-bracket[73,74] colon[74,75] colon[75,76] ident[76,87] left-curly-bracket[87,88] ident[88,93] colon[93,94] ident[94,97] right-curly-bracket[97,98] at-keyword[98,116|99,116] whitespace[116,117] ident[117,118] left-curly-bracket[118,119] right-curly-bracket[119,120] at-keyword[120,130|121,130] whitespace[130,131] ident[131,132] left-curly-bracket[132,133] right-curly-bracket[133,134] end=134
```

## parses: tree

```
Stylesheet[0,134]
  rules[0]: QualifiedRule[0,74] block[1,74]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,22] name="display" name[2,9] value[10,22]
      value: Ident[10,22] value="-webkit-flex"
    declarations[1]: Declaration[23,35] name="display" name[23,30] value[31,35]
      value: Ident[31,35] value="flex"
    declarations[2]: Declaration[36,52] name="user-select" name[36,47] value[48,52]
      value: Ident[48,52] value="none"
    declarations[3]: Declaration[53,73] name="color" name[53,58] value[59,73]
      value: Function[59,73] name="lab" name[59,62]
        value[0]: Percentage[63,66] value=50 integer value[63,65]
        value[1]: Whitespace[66,67] value=" "
        value[2]: Number[67,69] value=10 integer value[67,69]
        value[3]: Whitespace[69,70] value=" "
        value[4]: Number[70,72] value=10 integer value[70,72]
  rules[1]: QualifiedRule[74,98] block[87,98]
    prelude[0]: Colon[74,75] value=":"
    prelude[1]: Colon[75,76] value=":"
    prelude[2]: Ident[76,87] value="placeholder"
    declarations: Declaration[88,97] name="color" name[88,93] value[94,97]
      value: Ident[94,97] value="red"
  rules[2]: AtRule[98,120] name="-webkit-keyframes" name[99,116] block[118,120]
    prelude[0]: Whitespace[116,117] value=" "
    prelude[1]: Ident[117,118] value="k"
  rules[3]: AtRule[120,134] name="keyframes" name[121,130] block[132,134]
    prelude[0]: Whitespace[130,131] value=" "
    prelude[1]: Ident[131,132] value="k"
```

## prints {"mode":"beautify"}: code

```
a {
  display: -webkit-flex;
  display: flex;
  user-select: none;
  color: lab(50% 10 10);
}
::placeholder {
  color: red;
}
@-webkit-keyframes k {
}
@keyframes k {
}

```

## prints {"mode":"minify"}: code

```
a{user-select:none;color:lab(50% 10 10);display:-webkit-flex;display:flex}::placeholder{color:red}@-webkit-keyframes k{}@keyframes k{}
```

## prints {"mode":"minify","environment":{"browsers":["chrome abc"]}}: code

```
a{user-select:none;color:#8c7166;color:lab(50% 10 10);display:-webkit-flex;display:flex}::placeholder{color:red}@-webkit-keyframes k{}@keyframes k{}
```

## prints {"mode":"minify","environment":{"browsers":["chrome"]}}: code

```
a{user-select:none;color:#8c7166;color:lab(50% 10 10);display:-webkit-flex;display:flex}::placeholder{color:red}@-webkit-keyframes k{}@keyframes k{}
```

## prints {"mode":"minify","environment":{"browsers":["foo 1","op_mini all"]}}: code

```
a{user-select:none;color:#8c7166;color:lab(50% 10 10);display:-webkit-flex;display:flex}::placeholder{color:red}@-webkit-keyframes k{}@keyframes k{}
```

## prints {"mode":"minify","environment":{"browsers":["node 20"]}}: code

```
a{user-select:none;color:lab(50% 10 10);display:-webkit-flex;display:flex}::placeholder{color:red}@-webkit-keyframes k{}@keyframes k{}
```

## prints {"mode":"copy"}: code

```
a{display:-webkit-flex;display:flex;user-select:none;color:lab(50% 10 10)}::placeholder{color:red}@-webkit-keyframes k{}@keyframes k{}
```
