## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] number[15,16]integer whitespace[16,17] number[17,18]integer whitespace[18,19] number[19,20]integer whitespace[20,21] delim[21,22] whitespace[22,23] percentage[23,26|23,25]integer right-parenthesis[26,27] semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[2,30]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,27] name="color" name[4,9] value[11,27]
      value: Function[11,27] name="rgb" name[11,14]
        value[0]: Number[15,16] value=0 integer value[15,16]
        value[1]: Whitespace[16,17] value=" "
        value[2]: Number[17,18] value=0 integer value[17,18]
        value[3]: Whitespace[18,19] value=" "
        value[4]: Number[19,20] value=0 integer value[19,20]
        value[5]: Whitespace[20,21] value=" "
        value[6]: Delim[21,22] value="/"
        value[7]: Whitespace[22,23] value=" "
        value[8]: Percentage[23,26] value=50 integer value[23,25]
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(0 0 0 / 50%);
}

```

## prints {"mode":"minify"}: code

```
a{color:#00000080}
```

## prints {"mode":"copy"}: code

```
a { color: rgb(0 0 0 / 50%); }
```
