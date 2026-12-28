## tokenizes: tokens

```
delim[0,1] comma[1,2] colon[2,3] ident[3,11] left-curly-bracket[11,12] ident[12,25] colon[25,26] percentage[26,28|26,27]integer right-curly-bracket[28,29] whitespace[29,30] ident[30,31] whitespace[31,32] delim[32,33] comma[33,34] colon[34,35] ident[35,43] left-curly-bracket[43,44] ident[44,49] colon[49,50] ident[50,53] right-curly-bracket[53,54] whitespace[54,55] delim[55,56] ident[56,59] comma[59,60] colon[60,61] ident[61,69] left-curly-bracket[69,70] ident[70,75] colon[75,76] ident[76,79] right-curly-bracket[79,80] whitespace[80,81] end=81
```

## parses: tree

```
Stylesheet[0,81]
  rules[0]: QualifiedRule[0,29] block[11,29]
    prelude[0]: Delim[0,1] value=">"
    prelude[1]: Comma[1,2] value=","
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,11] value="autofill"
    declarations: Declaration[12,28] name="margin-inline" name[12,25] value[26,28]
      value: Percentage[26,28] value=0 integer value[26,27]
  rules[1]: QualifiedRule[30,54] block[43,54]
    prelude[0]: Ident[30,31] value="a"
    prelude[1]: Whitespace[31,32] value=" "
    prelude[2]: Delim[32,33] value=">"
    prelude[3]: Comma[33,34] value=","
    prelude[4]: Colon[34,35] value=":"
    prelude[5]: Ident[35,43] value="autofill"
    declarations: Declaration[44,53] name="color" name[44,49] value[50,53]
      value: Ident[50,53] value="red"
  rules[2]: QualifiedRule[55,80] block[69,80]
    prelude[0]: Delim[55,56] value="."
    prelude[1]: Ident[56,59] value="a>"
    prelude[2]: Comma[59,60] value=","
    prelude[3]: Colon[60,61] value=":"
    prelude[4]: Ident[61,69] value="autofill"
    declarations: Declaration[70,79] name="color" name[70,75] value[76,79]
      value: Ident[76,79] value="red"
```

## prints {"mode":"beautify"}: code

```
>,
:autofill {
  margin-inline: 0%;
}
a >,
:autofill {
  color: red;
}
.a\>,
:autofill {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:autofill,>{margin-inline:0%}:autofill,a>{color:red}.a\>,:autofill{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
:autofill,>{margin-inline:0%}:autofill,a>{color:red}:-webkit-autofill{color:red}.a\>,:autofill{color:red}
```

## prints {"mode":"copy"}: code

```
>,:autofill{margin-inline:0%}
a >,:autofill{color:red}
.a\>,:autofill{color:red}

```
