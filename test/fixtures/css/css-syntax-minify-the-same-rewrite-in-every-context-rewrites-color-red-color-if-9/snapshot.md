## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,11] colon[11,12] ident[12,15] semicolon[15,16] ident[16,21] colon[21,22] function[22,25|22,24] function[25,31|25,30] ident[31,34] colon[34,35] number[35,36]integer right-parenthesis[36,37] colon[37,38] ident[38,41] semicolon[41,42] ident[42,46] colon[46,47] ident[47,51] right-parenthesis[51,52] right-curly-bracket[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: QualifiedRule[0,54] block[2,54]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,53] block[5,53]
      prelude[0]: Delim[3,4] value="."
      prelude[1]: Ident[4,5] value="a"
      declarations[0]: Declaration[6,15] name="color" name[6,11] value[12,15]
        value: Ident[12,15] value="red"
      declarations[1]: Declaration[16,52] name="color" name[16,21] value[22,52]
        value: Function[22,52] name="if" name[22,24]
          value[0]: Function[25,37] name="style" name[25,30]
            value[0]: Ident[31,34] value="--x"
            value[1]: Colon[34,35] value=":"
            value[2]: Number[35,36] value=1 integer value[35,36]
          value[1]: Colon[37,38] value=":"
          value[2]: Ident[38,41] value="red"
          value[3]: Semicolon[41,42] value=";"
          value[4]: Ident[42,46] value="else"
          value[5]: Colon[46,47] value=":"
          value[6]: Ident[47,51] value="blue"
```

## prints {"mode":"beautify"}: code

```
.p {
  .a {
    color: red;
    color: if(style(--x:1):red;else:blue);
  }
}

```

## prints {"mode":"minify"}: code

```
.p{.a{color:red;color:if(style(--x:1):red;else:blue)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{.a{color:red;color:if(style(--x:1):red;else:blue)}}
```

## prints {"mode":"copy"}: code

```
.p{.a{color:red;color:if(style(--x:1):red;else:blue)}}
```
