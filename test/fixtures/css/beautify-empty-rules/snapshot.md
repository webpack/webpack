## tokenizes: tokens

```
delim[0,1] ident[1,6] whitespace[6,7] left-curly-bracket[7,8] right-curly-bracket[8,9] whitespace[9,10] at-keyword[10,16|11,16] whitespace[16,17] ident[17,23] whitespace[23,24] left-curly-bracket[24,25] whitespace[25,28] delim[28,29] ident[29,35] whitespace[35,36] left-curly-bracket[36,37] right-curly-bracket[37,38] whitespace[38,41] at-keyword[41,50|42,50] whitespace[50,51] left-parenthesis[51,52] ident[52,59] colon[59,60] whitespace[60,61] ident[61,65] right-parenthesis[65,66] whitespace[66,67] left-curly-bracket[67,68] right-curly-bracket[68,69] whitespace[69,70] right-curly-bracket[70,71] whitespace[71,72] at-keyword[72,78|73,78] whitespace[78,79] ident[79,86] whitespace[86,87] left-curly-bracket[87,88] right-curly-bracket[88,89] whitespace[89,90] delim[90,91] ident[91,95] left-curly-bracket[95,96] right-curly-bracket[96,97] whitespace[97,98] end=98
```

## parses: tree

```
Stylesheet[0,98]
  rules[0]: QualifiedRule[0,9] block[7,9]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,6] value="first"
    prelude[2]: Whitespace[6,7] value=" "
  rules[1]: AtRule[10,71] name="media" name[11,16] block[24,71]
    prelude[0]: Whitespace[16,17] value=" "
    prelude[1]: Ident[17,23] value="screen"
    prelude[2]: Whitespace[23,24] value=" "
    rules[0]: QualifiedRule[28,38] block[36,38]
      prelude[0]: Delim[28,29] value="."
      prelude[1]: Ident[29,35] value="second"
      prelude[2]: Whitespace[35,36] value=" "
    rules[1]: AtRule[41,69] name="supports" name[42,50] block[67,69]
      prelude[0]: Whitespace[50,51] value=" "
      prelude[1]: SimpleBlock[51,66] value="("
        value[0]: Ident[52,59] value="display"
        value[1]: Colon[59,60] value=":"
        value[2]: Whitespace[60,61] value=" "
        value[3]: Ident[61,65] value="grid"
      prelude[2]: Whitespace[66,67] value=" "
  rules[2]: AtRule[72,89] name="layer" name[73,78] block[87,89]
    prelude[0]: Whitespace[78,79] value=" "
    prelude[1]: Ident[79,86] value="example"
    prelude[2]: Whitespace[86,87] value=" "
  rules[3]: QualifiedRule[90,97] block[95,97]
    prelude[0]: Delim[90,91] value="."
    prelude[1]: Ident[91,95] value="1"
```

## prints {"mode":"beautify"}: code

```
.first {
}
@media screen {
  .second {
  }
  @supports (display: grid) {
  }
}
@layer example {
}
.\31   {
}

```

## prints {"mode":"minify"}: code

```
@layer example{}
```

## prints {"mode":"beautify","tabWidth":4}: code

```
.first {
}
@media screen {
    .second {
    }
    @supports (display: grid) {
    }
}
@layer example {
}
.\31   {
}

```

## prints {"mode":"copy"}: code

```
.first {}
@media screen {
  .second {}
  @supports (display: grid) {}
}
@layer example {}
.\31 {}

```
