## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] number[15,18]integer whitespace[18,19] percentage[19,22|19,21]integer whitespace[22,23] percentage[23,26|23,25]integer whitespace[26,27] delim[27,28] whitespace[28,29] percentage[29,32|29,31]integer right-parenthesis[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[2,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,34] name="color" name[4,9] value[11,33]
      value: Function[11,33] name="hsl" name[11,14]
        value[0]: Number[15,18] value=270 integer value[15,18]
        value[1]: Whitespace[18,19] value=" "
        value[2]: Percentage[19,22] value=60 integer value[19,21]
        value[3]: Whitespace[22,23] value=" "
        value[4]: Percentage[23,26] value=50 integer value[23,25]
        value[5]: Whitespace[26,27] value=" "
        value[6]: Delim[27,28] value="/"
        value[7]: Whitespace[28,29] value=" "
        value[8]: Percentage[29,32] value=15 integer value[29,31]
```

## prints {"mode":"beautify"}: code

```
a {
  color: hsl(270 60% 50% / 15%);
}

```

## prints {"mode":"minify"}: code

```
a{color:hsl(270 60% 50% / 15%)}
```

## prints {"mode":"copy"}: code

```
a { color: hsl(270 60% 50% / 15%) }
```
