## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] url[7,21|11,20] left-curly-bracket[21,22] delim[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,28] colon[28,29] number[29,30]integer right-curly-bracket[30,31] right-curly-bracket[31,32] delim[32,33] ident[33,34] left-curly-bracket[34,35] ident[35,38] colon[38,39] number[39,40]integer right-curly-bracket[40,41] at-keyword[41,47|42,47] whitespace[47,48] url[48,62|52,61] left-curly-bracket[62,63] delim[63,64] ident[64,65] left-curly-bracket[65,66] ident[66,69] colon[69,70] number[70,71]integer right-curly-bracket[71,72] right-curly-bracket[72,73] delim[73,74] ident[74,78] left-curly-bracket[78,79] ident[79,82] colon[82,83] number[83,84]integer right-curly-bracket[84,85] end=85
```

## parses: tree

```
Stylesheet[0,85]
  rules[0]: AtRule[0,32] name="layer" name[1,6] block[21,32]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Url[7,21] value="data:,x{y" value[11,20]
    rules: QualifiedRule[22,31] block[24,31]
      prelude[0]: Delim[22,23] value="."
      prelude[1]: Ident[23,24] value="a"
      declarations: Declaration[25,30] name="top" name[25,28] value[29,30]
        value: Number[29,30] value=0 integer value[29,30]
  rules[1]: QualifiedRule[32,41] block[34,41]
    prelude[0]: Delim[32,33] value="."
    prelude[1]: Ident[33,34] value="m"
    declarations: Declaration[35,40] name="top" name[35,38] value[39,40]
      value: Number[39,40] value=1 integer value[39,40]
  rules[2]: AtRule[41,73] name="layer" name[42,47] block[62,73]
    prelude[0]: Whitespace[47,48] value=" "
    prelude[1]: Url[48,62] value="data:,x{z" value[52,61]
    rules: QualifiedRule[63,72] block[65,72]
      prelude[0]: Delim[63,64] value="."
      prelude[1]: Ident[64,65] value="b"
      declarations: Declaration[66,71] name="top" name[66,69] value[70,71]
        value: Number[70,71] value=1 integer value[70,71]
  rules[3]: QualifiedRule[73,85] block[78,85]
    prelude[0]: Delim[73,74] value="."
    prelude[1]: Ident[74,78] value="next"
    declarations: Declaration[79,84] name="top" name[79,82] value[83,84]
      value: Number[83,84] value=2 integer value[83,84]
```

## prints {"mode":"beautify"}: code

```
@layer url(data:,x{y) {
  .a {
    top: 0;
  }
}
.m {
  top: 1;
}
@layer url(data:,x{z) {
  .b {
    top: 1;
  }
}
.next {
  top: 2;
}

```

## prints {"mode":"minify"}: code

```
@layer url(data:,x{y){.a{top:0}}.m{top:1}@layer url(data:,x{z){.b{top:1}}.next{top:2}
```

## prints {"mode":"copy"}: code

```
@layer url(data:,x{y){.a{top:0}}.m{top:1}@layer url(data:,x{z){.b{top:1}}.next{top:2}
```
