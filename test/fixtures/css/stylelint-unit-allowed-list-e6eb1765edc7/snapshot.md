## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,16|11,15] number[16,18]integer whitespace[18,19] number[19,21]integer whitespace[21,22] number[22,24]integer whitespace[24,25] delim[25,26] whitespace[26,27] percentage[27,30|27,29]integer right-parenthesis[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,32] name="color" name[4,9] value[11,31]
      value: Function[11,31] name="rgba" name[11,15]
        value[0]: Number[16,18] value=50 integer value[16,18]
        value[1]: Whitespace[18,19] value=" "
        value[2]: Number[19,21] value=50 integer value[19,21]
        value[3]: Whitespace[21,22] value=" "
        value[4]: Number[22,24] value=50 integer value[22,24]
        value[5]: Whitespace[24,25] value=" "
        value[6]: Delim[25,26] value="/"
        value[7]: Whitespace[26,27] value=" "
        value[8]: Percentage[27,30] value=30 integer value[27,29]
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgba(50 50 50 / 30%);
}

```

## prints {"mode":"minify"}: code

```
a{color:#3232324d}
```

## prints {"mode":"copy"}: code

```
a { color: rgba(50 50 50 / 30%) }
```
