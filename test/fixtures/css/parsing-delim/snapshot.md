## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,12] colon[12,13] whitespace[13,14] delim[14,15] whitespace[15,16] right-curly-bracket[16,17] whitespace[17,18] delim[18,19] ident[19,22] whitespace[22,23] left-curly-bracket[23,24] whitespace[24,25] ident[25,30] colon[30,31] whitespace[31,32] delim[32,33] whitespace[33,34] right-curly-bracket[34,35] whitespace[35,36] delim[36,37] ident[37,40] whitespace[40,41] left-curly-bracket[41,42] whitespace[42,43] ident[43,48] colon[48,49] whitespace[49,50] delim[50,51] whitespace[51,52] right-curly-bracket[52,53] whitespace[53,54] delim[54,55] ident[55,58] whitespace[58,59] left-curly-bracket[59,60] whitespace[60,61] ident[61,66] colon[66,67] whitespace[67,68] delim[68,69] whitespace[69,70] right-curly-bracket[70,71] whitespace[71,72] delim[72,73] ident[73,76] whitespace[76,77] left-curly-bracket[77,78] whitespace[78,79] ident[79,84] colon[84,85] whitespace[85,86] delim[86,87] whitespace[87,88] right-curly-bracket[88,89] whitespace[89,90] delim[90,91] ident[91,94] whitespace[94,95] left-curly-bracket[95,96] whitespace[96,97] ident[97,102] colon[102,103] whitespace[103,104] delim[104,105] whitespace[105,106] right-curly-bracket[106,107] whitespace[107,108] end=108
```

## parses: tree

```
Stylesheet[0,108]
  rules[0]: QualifiedRule[0,17] block[5,17]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,16] name="color" name[7,12] value[14,15]
      value: Delim[14,15] value="#"
  rules[1]: QualifiedRule[18,35] block[23,35]
    prelude[0]: Delim[18,19] value="."
    prelude[1]: Ident[19,22] value="foo"
    prelude[2]: Whitespace[22,23] value=" "
    declarations: Declaration[25,34] name="color" name[25,30] value[32,33]
      value: Delim[32,33] value="+"
  rules[2]: QualifiedRule[36,53] block[41,53]
    prelude[0]: Delim[36,37] value="."
    prelude[1]: Ident[37,40] value="foo"
    prelude[2]: Whitespace[40,41] value=" "
    declarations: Declaration[43,52] name="color" name[43,48] value[50,51]
      value: Delim[50,51] value="-"
  rules[3]: QualifiedRule[54,71] block[59,71]
    prelude[0]: Delim[54,55] value="."
    prelude[1]: Ident[55,58] value="foo"
    prelude[2]: Whitespace[58,59] value=" "
    declarations: Declaration[61,70] name="color" name[61,66] value[68,69]
      value: Delim[68,69] value="<"
  rules[4]: QualifiedRule[72,89] block[77,89]
    prelude[0]: Delim[72,73] value="."
    prelude[1]: Ident[73,76] value="foo"
    prelude[2]: Whitespace[76,77] value=" "
    declarations: Declaration[79,88] name="color" name[79,84] value[86,87]
      value: Delim[86,87] value=">"
  rules[5]: QualifiedRule[90,107] block[95,107]
    prelude[0]: Delim[90,91] value="."
    prelude[1]: Ident[91,94] value="foo"
    prelude[2]: Whitespace[94,95] value=" "
    declarations: Declaration[97,106] name="color" name[97,102] value[104,105]
      value: Delim[104,105] value="@"
```

## prints {"mode":"beautify"}: code

```
.foo {
  color: #;
}
.foo {
  color: +;
}
.foo {
  color: -;
}
.foo {
  color: <;
}
.foo {
  color: >;
}
.foo {
  color: @;
}

```

## prints {"mode":"minify"}: code

```
.foo{color:#}.foo{color:+}.foo{color:-}.foo{color:<}.foo{color:>}.foo{color:@}
```

## prints {"mode":"copy"}: code

```
.foo { color: # }
.foo { color: + }
.foo { color: - }
.foo { color: < }
.foo { color: > }
.foo { color: @ }

```
