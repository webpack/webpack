## tokenizes: tokens

```
ident[0,1] comma[1,2] ident[2,3] right-square-bracket[3,4] left-curly-bracket[4,5] ident[5,6] delim[6,7] left-curly-bracket[7,8] ident[8,9] colon[9,10] ident[10,11] right-curly-bracket[11,12] right-curly-bracket[12,13] ident[13,14] comma[14,15] ident[15,16] right-square-bracket[16,17] left-curly-bracket[17,18] ident[18,19] whitespace[19,20] delim[20,21] left-curly-bracket[21,22] ident[22,23] colon[23,24] ident[24,25] right-curly-bracket[25,26] right-curly-bracket[26,27] ident[27,28] whitespace[28,29] colon[29,30] function[30,33|30,32] ident[33,34] right-square-bracket[34,35] comma[35,36] ident[36,37] right-parenthesis[37,38] left-curly-bracket[38,39] ident[39,40] colon[40,41] ident[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules[0]: QualifiedRule[0,13] block[4,13]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Comma[1,2] value=","
    prelude[2]: Ident[2,3] value="b"
    prelude[3]: RightSquareBracket[3,4] value="]"
    rules: QualifiedRule[5,12] block[7,12]
      prelude[0]: Ident[5,6] value="x"
      prelude[1]: Delim[6,7] value="&"
      declarations: Declaration[8,11] name="c" name[8,9] value[10,11]
        value: Ident[10,11] value="d"
  rules[1]: QualifiedRule[13,27] block[17,27]
    prelude[0]: Ident[13,14] value="p"
    prelude[1]: Comma[14,15] value=","
    prelude[2]: Ident[15,16] value="b"
    prelude[3]: RightSquareBracket[16,17] value="]"
    rules: QualifiedRule[18,26] block[21,26]
      prelude[0]: Ident[18,19] value="x"
      prelude[1]: Whitespace[19,20] value=" "
      prelude[2]: Delim[20,21] value="&"
      declarations: Declaration[22,25] name="c" name[22,23] value[24,25]
        value: Ident[24,25] value="d"
  rules[2]: QualifiedRule[27,43] block[38,43]
    prelude[0]: Ident[27,28] value="x"
    prelude[1]: Whitespace[28,29] value=" "
    prelude[2]: Colon[29,30] value=":"
    prelude[3]: Function[30,38] name="is" name[30,32]
      value[0]: Ident[33,34] value="b"
      value[1]: RightSquareBracket[34,35] value="]"
      value[2]: Comma[35,36] value=","
      value[3]: Ident[36,37] value="p"
    declarations: Declaration[39,42] name="c" name[39,40] value[41,42]
      value: Ident[41,42] value="d"
```

## prints {"mode":"beautify"}: code

```
p,
b] {
  x& {
    c: d;
  }
}
p,
b] {
  x & {
    c: d;
  }
}
x :is(b], p) {
  c: d;
}

```

## prints {"mode":"minify"}: code

```
b],p{x&{c:d}}b],p{x &{c:d}}x :is(b],p){c:d}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
x :is(b],p){c:d}
```

## prints {"mode":"copy"}: code

```
p,b]{x&{c:d}}p,b]{x &{c:d}}x :is(b],p){c:d}
```
