## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] comment[4,17|6,15|4,6]/* whitespace[17,18] ident[18,22] colon[22,23] whitespace[23,24] function[24,29|24,28] number[29,30]integer comma[30,31] whitespace[31,32] number[32,33]integer comma[33,34] whitespace[34,35] number[35,36]integer comma[36,37] whitespace[37,38] number[38,39]integer right-parenthesis[39,40] semicolon[40,41] whitespace[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[2,43]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[18,40] name="clip" name[18,22] value[24,40]
      value: Function[24,40] name="rect" name[24,28]
        value[0]: Number[29,30] value=0 integer value[29,30]
        value[1]: Comma[30,31] value=","
        value[2]: Whitespace[31,32] value=" "
        value[3]: Number[32,33] value=0 integer value[32,33]
        value[4]: Comma[33,34] value=","
        value[5]: Whitespace[34,35] value=" "
        value[6]: Number[35,36] value=0 integer value[35,36]
        value[7]: Comma[36,37] value=","
        value[8]: Whitespace[37,38] value=" "
        value[9]: Number[38,39] value=0 integer value[38,39]
```

## prints {"mode":"beautify"}: code

```
a {
  /* comment */
  clip: rect(0, 0, 0, 0);
}

```

## prints {"mode":"minify"}: code

```
a{clip:rect(0,0,0,0)}
```

## prints {"mode":"copy"}: code

```
a { /* comment */ clip: rect(0, 0, 0, 0); }
```
