## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,28] colon[28,29] whitespace[29,30] function[30,34|30,33] ident[34,53] right-parenthesis[53,54] right-parenthesis[54,55] whitespace[55,56] ident[56,59] whitespace[59,60] left-parenthesis[60,61] ident[61,66] colon[66,67] whitespace[67,68] function[68,72|68,71] ident[72,91] right-parenthesis[91,92] right-parenthesis[92,93] whitespace[93,94] ident[94,97] whitespace[97,98] left-parenthesis[98,99] ident[99,111] whitespace[111,112] delim[112,113] whitespace[113,114] function[114,118|114,117] ident[118,138] right-parenthesis[138,139] whitespace[139,140] delim[140,141] whitespace[141,142] number[142,145]integer right-parenthesis[145,146] whitespace[146,147] left-curly-bracket[147,148] right-curly-bracket[148,149] end=149
```

## parses: tree

```
Stylesheet[0,149]
  rules: AtRule[0,149] name="media" name[1,6] block[147,149]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: Ident[14,17] value="and"
    prelude[4]: Whitespace[17,18] value=" "
    prelude[5]: SimpleBlock[18,55] value="("
      value[0]: Ident[19,28] value="min-width"
      value[1]: Colon[28,29] value=":"
      value[2]: Whitespace[29,30] value=" "
      value[3]: Function[30,54] name="env" name[30,33]
        value: Ident[34,53] value="some-width-variable"
    prelude[6]: Whitespace[55,56] value=" "
    prelude[7]: Ident[56,59] value="and"
    prelude[8]: Whitespace[59,60] value=" "
    prelude[9]: SimpleBlock[60,93] value="("
      value[0]: Ident[61,66] value="hover"
      value[1]: Colon[66,67] value=":"
      value[2]: Whitespace[67,68] value=" "
      value[3]: Function[68,92] name="env" name[68,71]
        value: Ident[72,91] value="some-width-variable"
    prelude[10]: Whitespace[93,94] value=" "
    prelude[11]: Ident[94,97] value="and"
    prelude[12]: Whitespace[97,98] value=" "
    prelude[13]: SimpleBlock[98,146] value="("
      value[0]: Ident[99,111] value="aspect-ratio"
      value[1]: Whitespace[111,112] value=" "
      value[2]: Delim[112,113] value="<"
      value[3]: Whitespace[113,114] value=" "
      value[4]: Function[114,139] name="env" name[114,117]
        value: Ident[118,138] value="some-number-variable"
      value[5]: Whitespace[139,140] value=" "
      value[6]: Delim[140,141] value="/"
      value[7]: Whitespace[141,142] value=" "
      value[8]: Number[142,145] value=100 integer value[142,145]
    prelude[14]: Whitespace[146,147] value=" "
```

## prints {"mode":"beautify"}: code

```
@media screen and (min-width: env(some-width-variable)) and (hover: env(some-width-variable)) and (aspect-ratio < env(some-number-variable) / 100) {
}

```

## prints {"mode":"copy"}: code

```
@media screen and (min-width: env(some-width-variable)) and (hover: env(some-width-variable)) and (aspect-ratio < env(some-number-variable) / 100) {}
```
