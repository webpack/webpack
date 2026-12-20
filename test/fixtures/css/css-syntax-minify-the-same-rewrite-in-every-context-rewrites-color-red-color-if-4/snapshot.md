## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,15] whitespace[15,16] left-parenthesis[16,17] ident[17,22] delim[22,23] delim[23,24] dimension[24,29|24,27|27,29]integer right-parenthesis[29,30] left-curly-bracket[30,31] delim[31,32] ident[32,33] left-curly-bracket[33,34] ident[34,39] colon[39,40] ident[40,43] semicolon[43,44] ident[44,49] colon[49,50] function[50,53|50,52] function[53,59|53,58] ident[59,62] colon[62,63] number[63,64]integer right-parenthesis[64,65] colon[65,66] ident[66,69] semicolon[69,70] ident[70,74] colon[74,75] ident[75,79] right-parenthesis[79,80] right-curly-bracket[80,81] right-curly-bracket[81,82] end=82
```

## parses: tree

```
Stylesheet[0,82]
  rules: AtRule[0,82] name="container" name[1,10] block[30,82]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,15] value="card"
    prelude[2]: Whitespace[15,16] value=" "
    prelude[3]: SimpleBlock[16,30] value="("
      value[0]: Ident[17,22] value="width"
      value[1]: Delim[22,23] value=">"
      value[2]: Delim[23,24] value="="
      value[3]: Dimension[24,29] name="px" value=400 integer name[27,29] value[24,27]
    rules: QualifiedRule[31,81] block[33,81]
      prelude[0]: Delim[31,32] value="."
      prelude[1]: Ident[32,33] value="a"
      declarations[0]: Declaration[34,43] name="color" name[34,39] value[40,43]
        value: Ident[40,43] value="red"
      declarations[1]: Declaration[44,80] name="color" name[44,49] value[50,80]
        value: Function[50,80] name="if" name[50,52]
          value[0]: Function[53,65] name="style" name[53,58]
            value[0]: Ident[59,62] value="--x"
            value[1]: Colon[62,63] value=":"
            value[2]: Number[63,64] value=1 integer value[63,64]
          value[1]: Colon[65,66] value=":"
          value[2]: Ident[66,69] value="red"
          value[3]: Semicolon[69,70] value=";"
          value[4]: Ident[70,74] value="else"
          value[5]: Colon[74,75] value=":"
          value[6]: Ident[75,79] value="blue"
```

## prints {"mode":"beautify"}: code

```
@container card (width>=400px) {
  .a {
    color: red;
    color: if(style(--x:1):red;else:blue);
  }
}

```

## prints {"mode":"minify"}: code

```
@container card (width>=400px){.a{color:red;color:if(style(--x:1):red;else:blue)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@container card (width>=400px){.a{color:red;color:if(style(--x:1):red;else:blue)}}
```

## prints {"mode":"copy"}: code

```
@container card (width>=400px){.a{color:red;color:if(style(--x:1):red;else:blue)}}
```
