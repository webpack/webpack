## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] number[15,17]integer whitespace[17,18] number[18,21]integer whitespace[21,22] number[22,24]integer whitespace[24,25] delim[25,26] whitespace[26,27] percentage[27,30|27,29]integer right-parenthesis[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,32] name="color" name[4,9] value[11,31]
      value: Function[11,31] name="rgb" name[11,14]
        value[0]: Number[15,17] value=51 integer value[15,17]
        value[1]: Whitespace[17,18] value=" "
        value[2]: Number[18,21] value=170 integer value[18,21]
        value[3]: Whitespace[21,22] value=" "
        value[4]: Number[22,24] value=51 integer value[22,24]
        value[5]: Whitespace[24,25] value=" "
        value[6]: Delim[25,26] value="/"
        value[7]: Whitespace[26,27] value=" "
        value[8]: Percentage[27,30] value=20 integer value[27,29]
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(51 170 51 / 20%);
}

```

## prints {"mode":"minify"}: code

```
a{color:#3a33}
```

## prints {"mode":"copy"}: code

```
a { color: rgb(51 170 51 / 20%) }
```
