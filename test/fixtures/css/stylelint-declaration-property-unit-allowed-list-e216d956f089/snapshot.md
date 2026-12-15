## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,16] colon[16,17] whitespace[17,18] function[18,23|18,22] dimension[23,29|23,26|26,29]integer comma[29,30] whitespace[30,31] percentage[31,34|31,33]integer comma[34,35] whitespace[35,36] percentage[36,39|36,38]integer comma[39,40] whitespace[40,41] number[41,44]number right-parenthesis[44,45] semicolon[45,46] whitespace[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[2,48]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,45] name="border-color" name[4,16] value[18,45]
      value: Function[18,45] name="hsla" name[18,22]
        value[0]: Dimension[23,29] name="deg" value=162 integer name[26,29] value[23,26]
        value[1]: Comma[29,30] value=","
        value[2]: Whitespace[30,31] value=" "
        value[3]: Percentage[31,34] value=51 integer value[31,33]
        value[4]: Comma[34,35] value=","
        value[5]: Whitespace[35,36] value=" "
        value[6]: Percentage[36,39] value=35 integer value[36,38]
        value[7]: Comma[39,40] value=","
        value[8]: Whitespace[40,41] value=" "
        value[9]: Number[41,44] value=0.8 value[41,44]
```

## prints {"mode":"beautify"}: code

```
a {
  border-color: hsla(162deg, 51%, 35%, 0.8);
}

```

## prints {"mode":"minify"}: code

```
a{border-color:#2c876bcc}
```

## prints {"mode":"copy"}: code

```
a { border-color: hsla(162deg, 51%, 35%, 0.8); }
```
