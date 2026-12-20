## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,17|11,16] percentage[17,20|17,19]integer whitespace[20,21] number[21,24]number whitespace[24,25] dimension[25,29|25,26|26,29]integer right-parenthesis[29,30] semicolon[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,30] name="color" name[4,9] value[11,30]
      value: Function[11,30] name="oklch" name[11,16]
        value[0]: Percentage[17,20] value=20 integer value[17,19]
        value[1]: Whitespace[20,21] value=" "
        value[2]: Number[21,24] value=0.1 value[21,24]
        value[3]: Whitespace[24,25] value=" "
        value[4]: Dimension[25,29] name="deg" value=0 integer name[26,29] value[25,26]
```

## prints {"mode":"beautify"}: code

```
a {
  color: oklch(20% 0.1 0deg);
}

```

## prints {"mode":"minify"}: code

```
a{color:oklch(20% .1 0deg)}
```

## prints {"mode":"copy"}: code

```
a { color: oklch(20% 0.1 0deg); }
```
