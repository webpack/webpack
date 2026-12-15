## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] number[15,17]integer whitespace[17,18] number[18,21]integer whitespace[21,22] number[22,25]integer whitespace[25,26] delim[26,27] whitespace[27,28] number[28,31]number right-parenthesis[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,33] name="color" name[4,9] value[11,32]
      value: Function[11,32] name="rgb" name[11,14]
        value[0]: Number[15,17] value=12 integer value[15,17]
        value[1]: Whitespace[17,18] value=" "
        value[2]: Number[18,21] value=122 integer value[18,21]
        value[3]: Whitespace[21,22] value=" "
        value[4]: Number[22,25] value=231 integer value[22,25]
        value[5]: Whitespace[25,26] value=" "
        value[6]: Delim[26,27] value="/"
        value[7]: Whitespace[27,28] value=" "
        value[8]: Number[28,31] value=0.2 value[28,31]
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(12 122 231 / 0.2);
}

```

## prints {"mode":"minify"}: code

```
a{color:#0c7ae733}
```

## prints {"mode":"copy"}: code

```
a { color: rgb(12 122 231 / 0.2) }
```
