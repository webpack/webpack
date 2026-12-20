## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,16|11,15] number[16,19]integer whitespace[19,20] number[20,21]integer whitespace[21,22] number[22,23]integer whitespace[23,24] delim[24,25] whitespace[25,26] percentage[26,29|26,28]integer right-parenthesis[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[2,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,31] name="color" name[4,9] value[11,30]
      value: Function[11,30] name="RGBA" name[11,15]
        value[0]: Number[16,19] value=240 integer value[16,19]
        value[1]: Whitespace[19,20] value=" "
        value[2]: Number[20,21] value=0 integer value[20,21]
        value[3]: Whitespace[21,22] value=" "
        value[4]: Number[22,23] value=0 integer value[22,23]
        value[5]: Whitespace[23,24] value=" "
        value[6]: Delim[24,25] value="/"
        value[7]: Whitespace[25,26] value=" "
        value[8]: Percentage[26,29] value=50 integer value[26,28]
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgba(240 0 0 / 50%);
}

```

## prints {"mode":"minify"}: code

```
a{color:#f0000080}
```

## prints {"mode":"copy"}: code

```
a { color: RGBA(240 0 0 / 50%) }
```
