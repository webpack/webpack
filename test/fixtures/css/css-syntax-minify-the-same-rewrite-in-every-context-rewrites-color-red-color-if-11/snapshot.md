## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] at-keyword[3,9|4,9] whitespace[9,10] left-parenthesis[10,11] ident[11,16] delim[16,17] delim[17,18] dimension[18,23|18,21|21,23]integer right-parenthesis[23,24] left-curly-bracket[24,25] ident[25,30] colon[30,31] ident[31,34] semicolon[34,35] ident[35,40] colon[40,41] function[41,44|41,43] function[44,50|44,49] ident[50,53] colon[53,54] number[54,55]integer right-parenthesis[55,56] colon[56,57] ident[57,60] semicolon[60,61] ident[61,65] colon[65,66] ident[66,70] right-parenthesis[70,71] right-curly-bracket[71,72] right-curly-bracket[72,73] end=73
```

## parses: tree

```
Stylesheet[0,73]
  rules: QualifiedRule[0,73] block[2,73]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: AtRule[3,72] name="media" name[4,9] block[24,72]
      prelude[0]: Whitespace[9,10] value=" "
      prelude[1]: SimpleBlock[10,24] value="("
        value[0]: Ident[11,16] value="width"
        value[1]: Delim[16,17] value=">"
        value[2]: Delim[17,18] value="="
        value[3]: Dimension[18,23] name="px" value=600 integer name[21,23] value[18,21]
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
.p {
  @media (width>=600px) {
    color: red;
    color: if(style(--x:1):red;else:blue);
  }
}

```

## prints {"mode":"minify"}: code

```
.p{@media (width>=600px){color:red;color:if(style(--x:1):red;else:blue)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{@media (width>=600px){color:red;color:if(style(--x:1):red;else:blue)}}
```

## prints {"mode":"copy"}: code

```
.p{@media (width>=600px){color:red;color:if(style(--x:1):red;else:blue)}}
```
