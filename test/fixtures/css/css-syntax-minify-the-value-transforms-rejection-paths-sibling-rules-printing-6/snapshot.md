## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] right-curly-bracket[12,13] delim[13,14] ident[14,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] function[22,26|22,25] number[26,27]integer whitespace[27,28] number[28,29]integer whitespace[29,30] number[30,31]integer delim[31,32] number[32,34]number right-parenthesis[34,35] right-curly-bracket[35,36] delim[36,37] ident[37,38] left-curly-bracket[38,39] ident[39,44] colon[44,45] ident[45,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules[0]: QualifiedRule[0,13] block[2,13]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,12] name="color" name[3,8] value[9,12]
      value: Ident[9,12] value="red"
  rules[1]: QualifiedRule[13,36] block[15,36]
    prelude[0]: Delim[13,14] value="."
    prelude[1]: Ident[14,15] value="a"
    declarations: Declaration[16,35] name="color" name[16,21] value[22,35]
      value: Function[22,35] name="rgb" name[22,25]
        value[0]: Number[26,27] value=1 integer value[26,27]
        value[1]: Whitespace[27,28] value=" "
        value[2]: Number[28,29] value=2 integer value[28,29]
        value[3]: Whitespace[29,30] value=" "
        value[4]: Number[30,31] value=3 integer value[30,31]
        value[5]: Delim[31,32] value="/"
        value[6]: Number[32,34] value=0.5 value[32,34]
  rules[2]: QualifiedRule[36,53] block[38,53]
    prelude[0]: Delim[36,37] value="."
    prelude[1]: Ident[37,38] value="a"
    declarations: Declaration[39,52] name="color" name[39,44] value[45,52]
      value: Ident[45,52] value="inherit"
```

## prints {"mode":"beautify"}: code

```
.a {
  color: red;
}
.a {
  color: rgb(1 2 3/0.5);
}
.a {
  color: inherit;
}

```

## prints {"mode":"minify"}: code

```
.a{color:inherit}
```

## prints {"mode":"copy"}: code

```
.a{color:red}.a{color:rgb(1 2 3/.5)}.a{color:inherit}
```
