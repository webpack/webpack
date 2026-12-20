## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,18] colon[18,19] ident[19,23] right-parenthesis[23,24] left-curly-bracket[24,25] delim[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,33] colon[33,34] ident[34,37] semicolon[37,38] ident[38,43] colon[43,44] function[44,47|44,46] function[47,53|47,52] ident[53,56] colon[56,57] number[57,58]integer right-parenthesis[58,59] colon[59,60] ident[60,63] semicolon[63,64] ident[64,68] colon[68,69] ident[69,73] right-parenthesis[73,74] right-curly-bracket[74,75] right-curly-bracket[75,76] end=76
```

## parses: tree

```
Stylesheet[0,76]
  rules: AtRule[0,76] name="supports" name[1,9] block[24,76]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,24] value="("
      value[0]: Ident[11,18] value="display"
      value[1]: Colon[18,19] value=":"
      value[2]: Ident[19,23] value="grid"
    rules: QualifiedRule[25,75] block[27,75]
      prelude[0]: Delim[25,26] value="."
      prelude[1]: Ident[26,27] value="a"
      declarations[0]: Declaration[28,37] name="color" name[28,33] value[34,37]
        value: Ident[34,37] value="red"
      declarations[1]: Declaration[38,74] name="color" name[38,43] value[44,74]
        value: Function[44,74] name="if" name[44,46]
          value[0]: Function[47,59] name="style" name[47,52]
            value[0]: Ident[53,56] value="--x"
            value[1]: Colon[56,57] value=":"
            value[2]: Number[57,58] value=1 integer value[57,58]
          value[1]: Colon[59,60] value=":"
          value[2]: Ident[60,63] value="red"
          value[3]: Semicolon[63,64] value=";"
          value[4]: Ident[64,68] value="else"
          value[5]: Colon[68,69] value=":"
          value[6]: Ident[69,73] value="blue"
```

## prints {"mode":"beautify"}: code

```
@supports (display: grid) {
  .a {
    color: red;
    color: if(style(--x:1):red;else:blue);
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(display:grid){.a{color:red;color:if(style(--x:1):red;else:blue)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@supports(display:grid){.a{color:red;color:if(style(--x:1):red;else:blue)}}
```

## prints {"mode":"copy"}: code

```
@supports (display:grid){.a{color:red;color:if(style(--x:1):red;else:blue)}}
```
