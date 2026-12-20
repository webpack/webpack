## tokenizes: tokens

```
delim[0,1] ident[1,4] comma[4,5] whitespace[5,6] delim[6,7] ident[7,10] comma[10,11] whitespace[11,12] delim[12,13] ident[13,18] colon[18,19] function[19,23|19,22] delim[23,24] ident[24,28] comma[28,29] whitespace[29,30] delim[30,31] ident[31,35] right-parenthesis[35,36] left-curly-bracket[36,37] ident[37,42] colon[42,43] ident[43,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: QualifiedRule[0,47] block[36,47]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="one"
    prelude[2]: Comma[4,5] value=","
    prelude[3]: Whitespace[5,6] value=" "
    prelude[4]: Delim[6,7] value="."
    prelude[5]: Ident[7,10] value="two"
    prelude[6]: Comma[10,11] value=","
    prelude[7]: Whitespace[11,12] value=" "
    prelude[8]: Delim[12,13] value="."
    prelude[9]: Ident[13,18] value="three"
    prelude[10]: Colon[18,19] value=":"
    prelude[11]: Function[19,36] name="not" name[19,22]
      value[0]: Delim[23,24] value="."
      value[1]: Ident[24,28] value="four"
      value[2]: Comma[28,29] value=","
      value[3]: Whitespace[29,30] value=" "
      value[4]: Delim[30,31] value="."
      value[5]: Ident[31,35] value="five"
    declarations: Declaration[37,46] name="color" name[37,42] value[43,46]
      value: Ident[43,46] value="red"
```

## prints {"mode":"beautify"}: code

```
.one,
.two,
.three:not(.four, .five) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.one,.three:not(.four,.five),.two{color:red}
```

## prints {"mode":"copy"}: code

```
.one, .two, .three:not(.four, .five){color:red}
```
