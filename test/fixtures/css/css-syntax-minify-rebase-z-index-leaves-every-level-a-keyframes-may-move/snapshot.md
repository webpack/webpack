## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] ident[18,22] whitespace[22,23] left-curly-bracket[23,24] whitespace[24,25] ident[25,32] colon[32,33] whitespace[33,34] number[34,35]integer whitespace[35,36] right-curly-bracket[36,37] whitespace[37,38] ident[38,40] whitespace[40,41] left-curly-bracket[41,42] whitespace[42,43] ident[43,50] colon[50,51] whitespace[51,52] number[52,56]integer whitespace[56,57] right-curly-bracket[57,58] whitespace[58,59] right-curly-bracket[59,60] whitespace[60,61] delim[61,62] ident[62,63] whitespace[63,64] left-curly-bracket[64,65] whitespace[65,66] ident[66,73] colon[73,74] whitespace[74,75] number[75,77]integer whitespace[77,78] right-curly-bracket[78,79] whitespace[79,80] delim[80,81] ident[81,82] whitespace[82,83] left-curly-bracket[83,84] whitespace[84,85] ident[85,92] colon[92,93] whitespace[93,94] number[94,98]integer whitespace[98,99] right-curly-bracket[99,100] whitespace[100,101] end=101
```

## parses: tree

```
Stylesheet[0,101]
  rules[0]: AtRule[0,60] name="keyframes" name[1,10] block[16,60]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,15] value="rise"
    prelude[2]: Whitespace[15,16] value=" "
    rules[0]: QualifiedRule[18,37] block[23,37]
      prelude[0]: Ident[18,22] value="from"
      prelude[1]: Whitespace[22,23] value=" "
      declarations: Declaration[25,36] name="z-index" name[25,32] value[34,35]
        value: Number[34,35] value=1 integer value[34,35]
    rules[1]: QualifiedRule[38,58] block[41,58]
      prelude[0]: Ident[38,40] value="to"
      prelude[1]: Whitespace[40,41] value=" "
      declarations: Declaration[43,57] name="z-index" name[43,50] value[52,56]
        value: Number[52,56] value=1000 integer value[52,56]
  rules[1]: QualifiedRule[61,79] block[64,79]
    prelude[0]: Delim[61,62] value="."
    prelude[1]: Ident[62,63] value="a"
    prelude[2]: Whitespace[63,64] value=" "
    declarations: Declaration[66,78] name="z-index" name[66,73] value[75,77]
      value: Number[75,77] value=10 integer value[75,77]
  rules[2]: QualifiedRule[80,100] block[83,100]
    prelude[0]: Delim[80,81] value="."
    prelude[1]: Ident[81,82] value="b"
    prelude[2]: Whitespace[82,83] value=" "
    declarations: Declaration[85,99] name="z-index" name[85,92] value[94,98]
      value: Number[94,98] value=2000 integer value[94,98]
```

## prints {"mode":"beautify"}: code

```
@keyframes rise {
  from {
    z-index: 1;
  }
  to {
    z-index: 1000;
  }
}
.a {
  z-index: 10;
}
.b {
  z-index: 2000;
}

```

## prints {"mode":"minify"}: code

```
@keyframes rise{0%{z-index:1}to{z-index:1000}}.a{z-index:10}.b{z-index:2000}
```

## prints {"mode":"minify","transforms":{"rebaseZIndex":true}}: code

```
@keyframes rise{0%{z-index:1}to{z-index:1000}}.a{z-index:10}.b{z-index:2000}
```

## prints {"mode":"copy"}: code

```
@keyframes rise { from { z-index: 1 } to { z-index: 1000 } }
.a { z-index: 10 }
.b { z-index: 2000 }

```
