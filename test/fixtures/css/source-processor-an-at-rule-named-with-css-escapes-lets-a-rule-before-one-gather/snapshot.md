## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] right-curly-bracket[12,13] delim[13,14] ident[14,15] left-curly-bracket[15,16] ident[16,22] colon[22,23] number[23,24]integer right-curly-bracket[24,25] delim[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,33] colon[33,34] ident[34,37] right-curly-bracket[37,38] at-keyword[38,47|39,47] whitespace[47,48] ident[48,53] left-curly-bracket[53,54] delim[54,55] ident[55,56] left-curly-bracket[56,57] ident[57,62] colon[62,63] ident[63,67] right-curly-bracket[67,68] right-curly-bracket[68,69] end=69
```

## parses: tree

```
Stylesheet[0,69]
  rules[0]: QualifiedRule[0,13] block[2,13]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,12] name="color" name[3,8] value[9,12]
      value: Ident[9,12] value="red"
  rules[1]: QualifiedRule[13,25] block[15,25]
    prelude[0]: Delim[13,14] value="."
    prelude[1]: Ident[14,15] value="b"
    declarations: Declaration[16,24] name="margin" name[16,22] value[23,24]
      value: Number[23,24] value=0 integer value[23,24]
  rules[2]: QualifiedRule[25,38] block[27,38]
    prelude[0]: Delim[25,26] value="."
    prelude[1]: Ident[26,27] value="c"
    declarations: Declaration[28,37] name="color" name[28,33] value[34,37]
      value: Ident[34,37] value="red"
  rules[3]: AtRule[38,69] name="media" name[39,47] block[53,69]
    prelude[0]: Whitespace[47,48] value=" "
    prelude[1]: Ident[48,53] value="print"
    rules: QualifiedRule[54,68] block[56,68]
      prelude[0]: Delim[54,55] value="."
      prelude[1]: Ident[55,56] value="z"
      declarations: Declaration[57,67] name="color" name[57,62] value[63,67]
        value: Ident[63,67] value="blue"
```

## prints {"mode":"beautify"}: code

```
.a {
  color: red;
}
.b {
  margin: 0;
}
.c {
  color: red;
}
@\6d edia print {
  .z {
    color: blue;
  }
}

```

## prints {"mode":"minify"}: code

```
.a{color:red}.b{margin:0}.c{color:red}@media print{.z{color:blue}}
```

## prints {"mode":"minify","transforms":{"rewriteEscapes":false},"mergeDistantRules":true}: code

```
.a,.c{color:red}.b{margin:0}@\6d edia print{.z{color:blue}}
```

## prints {"mode":"copy"}: code

```
.a{color:red}.b{margin:0}.c{color:red}@\6d edia print{.z{color:blue}}
```
