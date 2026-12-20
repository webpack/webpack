## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] delim[13,14] delim[14,15] dimension[15,20|15,18|18,20]integer right-parenthesis[20,21] left-curly-bracket[21,22] delim[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,30] colon[30,31] ident[31,34] semicolon[34,35] ident[35,40] colon[40,41] function[41,44|41,43] function[44,50|44,49] ident[50,53] colon[53,54] number[54,55]integer right-parenthesis[55,56] colon[56,57] ident[57,60] semicolon[60,61] ident[61,65] colon[65,66] ident[66,70] right-parenthesis[70,71] right-curly-bracket[71,72] right-curly-bracket[72,73] end=73
```

## parses: tree

```
Stylesheet[0,73]
  rules: AtRule[0,73] name="media" name[1,6] block[21,73]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,21] value="("
      value[0]: Ident[8,13] value="width"
      value[1]: Delim[13,14] value=">"
      value[2]: Delim[14,15] value="="
      value[3]: Dimension[15,20] name="px" value=600 integer name[18,20] value[15,18]
    rules: QualifiedRule[22,72] block[24,72]
      prelude[0]: Delim[22,23] value="."
      prelude[1]: Ident[23,24] value="a"
      declarations[0]: Declaration[25,34] name="color" name[25,30] value[31,34]
        value: Ident[31,34] value="red"
      declarations[1]: Declaration[35,71] name="color" name[35,40] value[41,71]
        value: Function[41,71] name="if" name[41,43]
          value[0]: Function[44,56] name="style" name[44,49]
            value[0]: Ident[50,53] value="--x"
            value[1]: Colon[53,54] value=":"
            value[2]: Number[54,55] value=1 integer value[54,55]
          value[1]: Colon[56,57] value=":"
          value[2]: Ident[57,60] value="red"
          value[3]: Semicolon[60,61] value=";"
          value[4]: Ident[61,65] value="else"
          value[5]: Colon[65,66] value=":"
          value[6]: Ident[66,70] value="blue"
```

## prints {"mode":"beautify"}: code

```
@media (width>=600px) {
  .a {
    color: red;
    color: if(style(--x:1):red;else:blue);
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width>=600px){.a{color:red;color:if(style(--x:1):red;else:blue)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@media (width>=600px){.a{color:red;color:if(style(--x:1):red;else:blue)}}
```

## prints {"mode":"copy"}: code

```
@media (width>=600px){.a{color:red;color:if(style(--x:1):red;else:blue)}}
```
