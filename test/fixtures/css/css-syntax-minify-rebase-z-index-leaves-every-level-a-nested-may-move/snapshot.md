## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] left-curly-bracket[3,4] whitespace[4,5] ident[5,12] colon[12,13] whitespace[13,14] number[14,18]integer whitespace[18,19] right-curly-bracket[19,20] whitespace[20,21] delim[21,22] ident[22,23] whitespace[23,24] left-curly-bracket[24,25] whitespace[25,26] ident[26,33] colon[33,34] whitespace[34,35] number[35,38]integer semicolon[38,39] whitespace[39,40] delim[40,41] whitespace[41,42] delim[42,43] ident[43,44] whitespace[44,45] left-curly-bracket[45,46] whitespace[46,47] ident[47,52] colon[52,53] whitespace[53,54] ident[54,57] whitespace[57,58] right-curly-bracket[58,59] whitespace[59,60] ident[60,67] colon[67,68] whitespace[68,69] function[69,73|69,72] ident[73,80] right-parenthesis[80,81] whitespace[81,82] right-curly-bracket[82,83] whitespace[83,84] end=84
```

## parses: tree

```
Stylesheet[0,84]
  rules[0]: QualifiedRule[0,20] block[3,20]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,3] value=" "
    declarations: Declaration[5,19] name="z-index" name[5,12] value[14,18]
      value: Number[14,18] value=1000 integer value[14,18]
  rules[1]: QualifiedRule[21,83] block[24,83]
    prelude[0]: Delim[21,22] value="."
    prelude[1]: Ident[22,23] value="b"
    prelude[2]: Whitespace[23,24] value=" "
    declarations[0]: Declaration[26,38] name="--level" name[26,33] value[35,38]
      value: Number[35,38] value=500 integer value[35,38]
    declarations[1]: Declaration[60,82] name="z-index" name[60,67] value[69,81]
      value: Function[69,81] name="var" name[69,72]
        value: Ident[73,80] value="--level"
    rules: QualifiedRule[40,59] block[45,59]
      prelude[0]: Delim[40,41] value="&"
      prelude[1]: Whitespace[41,42] value=" "
      prelude[2]: Delim[42,43] value="."
      prelude[3]: Ident[43,44] value="c"
      prelude[4]: Whitespace[44,45] value=" "
      declarations: Declaration[47,58] name="color" name[47,52] value[54,57]
        value: Ident[54,57] value="red"
```

## prints {"mode":"beautify"}: code

```
.a {
  z-index: 1000;
}
.b {
  --level: 500;
  & .c {
    color: red;
  }
  z-index: var(--level);
}

```

## prints {"mode":"minify"}: code

```
.a{z-index:1000}.b{--level:500;& .c{color:red}z-index:var(--level)}
```

## prints {"mode":"minify","transforms":{"rebaseZIndex":true}}: code

```
.a{z-index:1000}.b{--level:500;& .c{color:red}z-index:var(--level)}
```

## prints {"mode":"copy"}: code

```
.a { z-index: 1000 }
.b { --level: 500; & .c { color: red } z-index: var(--level) }

```
