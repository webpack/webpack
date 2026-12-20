## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] delim[8,9] ident[9,13] right-parenthesis[13,14] left-curly-bracket[14,15] delim[15,16] ident[16,17] left-curly-bracket[17,18] ident[18,23] colon[23,24] ident[24,27] semicolon[27,28] ident[28,33] colon[33,34] function[34,37|34,36] function[37,43|37,42] ident[43,46] colon[46,47] number[47,48]integer right-parenthesis[48,49] colon[49,50] ident[50,53] semicolon[53,54] ident[54,58] colon[58,59] ident[59,63] right-parenthesis[63,64] right-curly-bracket[64,65] right-curly-bracket[65,66] end=66
```

## parses: tree

```
Stylesheet[0,66]
  rules: AtRule[0,66] name="scope" name[1,6] block[14,66]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,14] value="("
      value[0]: Delim[8,9] value="."
      value[1]: Ident[9,13] value="card"
    rules: QualifiedRule[15,65] block[17,65]
      prelude[0]: Delim[15,16] value="."
      prelude[1]: Ident[16,17] value="a"
      declarations[0]: Declaration[18,27] name="color" name[18,23] value[24,27]
        value: Ident[24,27] value="red"
      declarations[1]: Declaration[28,64] name="color" name[28,33] value[34,64]
        value: Function[34,64] name="if" name[34,36]
          value[0]: Function[37,49] name="style" name[37,42]
            value[0]: Ident[43,46] value="--x"
            value[1]: Colon[46,47] value=":"
            value[2]: Number[47,48] value=1 integer value[47,48]
          value[1]: Colon[49,50] value=":"
          value[2]: Ident[50,53] value="red"
          value[3]: Semicolon[53,54] value=";"
          value[4]: Ident[54,58] value="else"
          value[5]: Colon[58,59] value=":"
          value[6]: Ident[59,63] value="blue"
```

## prints {"mode":"beautify"}: code

```
@scope (.card) {
  .a {
    color: red;
    color: if(style(--x:1):red;else:blue);
  }
}

```

## prints {"mode":"minify"}: code

```
@scope(.card){.a{color:red;color:if(style(--x:1):red;else:blue)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@scope(.card){.a{color:red;color:if(style(--x:1):red;else:blue)}}
```

## prints {"mode":"copy"}: code

```
@scope (.card){.a{color:red;color:if(style(--x:1):red;else:blue)}}
```
