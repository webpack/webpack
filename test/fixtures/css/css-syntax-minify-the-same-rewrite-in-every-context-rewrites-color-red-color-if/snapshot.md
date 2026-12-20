## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] semicolon[12,13] ident[13,18] colon[18,19] function[19,22|19,21] function[22,28|22,27] ident[28,31] colon[31,32] number[32,33]integer right-parenthesis[33,34] colon[34,35] ident[35,38] semicolon[38,39] ident[39,43] colon[43,44] ident[44,48] right-parenthesis[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[2,50]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,12] name="color" name[3,8] value[9,12]
      value: Ident[9,12] value="red"
    declarations[1]: Declaration[13,49] name="color" name[13,18] value[19,49]
      value: Function[19,49] name="if" name[19,21]
        value[0]: Function[22,34] name="style" name[22,27]
          value[0]: Ident[28,31] value="--x"
          value[1]: Colon[31,32] value=":"
          value[2]: Number[32,33] value=1 integer value[32,33]
        value[1]: Colon[34,35] value=":"
        value[2]: Ident[35,38] value="red"
        value[3]: Semicolon[38,39] value=";"
        value[4]: Ident[39,43] value="else"
        value[5]: Colon[43,44] value=":"
        value[6]: Ident[44,48] value="blue"
```

## prints {"mode":"beautify"}: code

```
.a {
  color: red;
  color: if(style(--x:1):red;else:blue);
}

```

## prints {"mode":"minify"}: code

```
.a{color:red;color:if(style(--x:1):red;else:blue)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.a{color:red;color:if(style(--x:1):red;else:blue)}
```

## prints {"mode":"copy"}: code

```
.a{color:red;color:if(style(--x:1):red;else:blue)}
```
