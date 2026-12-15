## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] number[15,17]integer whitespace[17,18] number[18,20]integer whitespace[20,21] number[21,23]integer whitespace[23,24] percentage[24,27|24,26]integer right-parenthesis[27,28] semicolon[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,28] name="color" name[4,9] value[11,28]
      value: Function[11,28] name="rgb" name[11,14]
        value[0]: Number[15,17] value=67 integer value[15,17]
        value[1]: Whitespace[17,18] value=" "
        value[2]: Number[18,20] value=67 integer value[18,20]
        value[3]: Whitespace[20,21] value=" "
        value[4]: Number[21,23] value=67 integer value[21,23]
        value[5]: Whitespace[23,24] value=" "
        value[6]: Percentage[24,27] value=70 integer value[24,26]
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(67 67 67 70%);
}

```

## prints {"mode":"minify"}: code

```
a{color:rgb(67 67 67 70%)}
```

## prints {"mode":"copy"}: code

```
a { color: rgb(67 67 67 70%); }
```
