## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] right-curly-bracket[12,13] delim[13,14] ident[14,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,26] right-curly-bracket[26,27] at-keyword[27,37|28,37] whitespace[37,38] ident[38,39] left-curly-bracket[39,40] ident[40,44] left-curly-bracket[44,45] ident[45,52] colon[52,53] number[53,54]integer right-curly-bracket[54,55] right-curly-bracket[55,56] delim[56,57] ident[57,58] left-curly-bracket[58,59] ident[59,64] colon[64,65] ident[65,68] right-curly-bracket[68,69] end=69
```

## parses: tree

```
Stylesheet[0,69]
  rules[0]: QualifiedRule[0,13] block[2,13]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,12] name="color" name[3,8] value[9,12]
      value: Ident[9,12] value="red"
  rules[1]: QualifiedRule[13,27] block[15,27]
    prelude[0]: Delim[13,14] value="."
    prelude[1]: Ident[14,15] value="b"
    declarations: Declaration[16,26] name="color" name[16,21] value[22,26]
      value: Ident[22,26] value="blue"
  rules[2]: AtRule[27,56] name="keyframes" name[28,37] block[39,56]
    prelude[0]: Whitespace[37,38] value=" "
    prelude[1]: Ident[38,39] value="k"
    rules: QualifiedRule[40,55] block[44,55]
      prelude: Ident[40,44] value="from"
      declarations: Declaration[45,54] name="opacity" name[45,52] value[53,54]
        value: Number[53,54] value=0 integer value[53,54]
  rules[3]: QualifiedRule[56,69] block[58,69]
    prelude[0]: Delim[56,57] value="."
    prelude[1]: Ident[57,58] value="c"
    declarations: Declaration[59,68] name="color" name[59,64] value[65,68]
      value: Ident[65,68] value="red"
```

## prints {"mode":"beautify"}: code

```
.a {
  color: red;
}
.b {
  color: blue;
}
@keyframes k {
  from {
    opacity: 0;
  }
}
.c {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a{color:red}.b{color:blue}@keyframes k{0%{opacity:0}}.c{color:red}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
.a{color:red}.b{color:blue}@keyframes k{0%{opacity:0}}.c{color:red}
```

## prints {"mode":"copy"}: code

```
.a{color:red}.b{color:blue}@keyframes k{from{opacity:0}}.c{color:red}
```
