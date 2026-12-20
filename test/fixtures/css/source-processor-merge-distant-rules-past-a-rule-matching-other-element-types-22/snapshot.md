## tokenizes: tokens

```
ident[0,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] right-curly-bracket[12,13] ident[13,14] colon[14,15] function[15,25|15,24] dimension[25,27|25,26|26,27]integer whitespace[27,28] delim[28,29] whitespace[29,30] number[30,31]integer right-parenthesis[31,32] left-curly-bracket[32,33] ident[33,38] colon[38,39] ident[39,43] right-curly-bracket[43,44] ident[44,46] left-curly-bracket[46,47] ident[47,52] colon[52,53] ident[53,56] right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules[0]: QualifiedRule[0,13] block[2,13]
    prelude: Ident[0,2] value="h1"
    declarations: Declaration[3,12] name="color" name[3,8] value[9,12]
      value: Ident[9,12] value="red"
  rules[1]: QualifiedRule[13,44] block[32,44]
    prelude[0]: Ident[13,14] value="p"
    prelude[1]: Colon[14,15] value=":"
    prelude[2]: Function[15,32] name="nth-child" name[15,24]
      value[0]: Dimension[25,27] name="n" value=2 integer name[26,27] value[25,26]
      value[1]: Whitespace[27,28] value=" "
      value[2]: Delim[28,29] value="+"
      value[3]: Whitespace[29,30] value=" "
      value[4]: Number[30,31] value=1 integer value[30,31]
    declarations: Declaration[33,43] name="color" name[33,38] value[39,43]
      value: Ident[39,43] value="blue"
  rules[2]: QualifiedRule[44,57] block[46,57]
    prelude: Ident[44,46] value="h2"
    declarations: Declaration[47,56] name="color" name[47,52] value[53,56]
      value: Ident[53,56] value="red"
```

## prints {"mode":"beautify"}: code

```
h1 {
  color: red;
}
p:nth-child(2n + 1) {
  color: blue;
}
h2 {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
h1{color:red}p:nth-child(odd){color:blue}h2{color:red}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
h1,h2{color:red}p:nth-child(odd){color:blue}
```

## prints {"mode":"copy"}: code

```
h1{color:red}p:nth-child(2n + 1){color:blue}h2{color:red}
```
