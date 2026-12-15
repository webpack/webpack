## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] number[15,18]integer whitespace[18,19] number[19,20]integer whitespace[20,21] number[21,22]integer whitespace[22,23] delim[23,24] whitespace[24,25] percentage[25,28|25,27]integer right-parenthesis[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,30] name="color" name[4,9] value[11,29]
      value: Function[11,29] name="RgB" name[11,14]
        value[0]: Number[15,18] value=240 integer value[15,18]
        value[1]: Whitespace[18,19] value=" "
        value[2]: Number[19,20] value=0 integer value[19,20]
        value[3]: Whitespace[20,21] value=" "
        value[4]: Number[21,22] value=0 integer value[21,22]
        value[5]: Whitespace[22,23] value=" "
        value[6]: Delim[23,24] value="/"
        value[7]: Whitespace[24,25] value=" "
        value[8]: Percentage[25,28] value=50 integer value[25,27]
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(240 0 0 / 50%);
}

```

## prints {"mode":"minify"}: code

```
a{color:#f0000080}
```

## prints {"mode":"copy"}: code

```
a { color: RgB(240 0 0 / 50%) }
```
