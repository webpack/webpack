## tokenizes: tokens

```
at-keyword[0,15|1,15] left-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] ident[25,28] semicolon[28,29] ident[29,34] colon[34,35] function[35,38|35,37] function[38,44|38,43] ident[44,47] colon[47,48] number[48,49]integer right-parenthesis[49,50] colon[50,51] ident[51,54] semicolon[54,55] ident[55,59] colon[59,60] ident[60,64] right-parenthesis[64,65] right-curly-bracket[65,66] right-curly-bracket[66,67] end=67
```

## parses: tree

```
Stylesheet[0,67]
  rules: AtRule[0,67] name="starting-style" name[1,15] block[15,67]
    rules: QualifiedRule[16,66] block[18,66]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,18] value="a"
      declarations[0]: Declaration[19,28] name="color" name[19,24] value[25,28]
        value: Ident[25,28] value="red"
      declarations[1]: Declaration[29,65] name="color" name[29,34] value[35,65]
        value: Function[35,65] name="if" name[35,37]
          value[0]: Function[38,50] name="style" name[38,43]
            value[0]: Ident[44,47] value="--x"
            value[1]: Colon[47,48] value=":"
            value[2]: Number[48,49] value=1 integer value[48,49]
          value[1]: Colon[50,51] value=":"
          value[2]: Ident[51,54] value="red"
          value[3]: Semicolon[54,55] value=";"
          value[4]: Ident[55,59] value="else"
          value[5]: Colon[59,60] value=":"
          value[6]: Ident[60,64] value="blue"
```

## prints {"mode":"beautify"}: code

```
@starting-style {
  .a {
    color: red;
    color: if(style(--x:1):red;else:blue);
  }
}

```

## prints {"mode":"minify"}: code

```
@starting-style{.a{color:red;color:if(style(--x:1):red;else:blue)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@starting-style{.a{color:red;color:if(style(--x:1):red;else:blue)}}
```

## prints {"mode":"copy"}: code

```
@starting-style{.a{color:red;color:if(style(--x:1):red;else:blue)}}
```
