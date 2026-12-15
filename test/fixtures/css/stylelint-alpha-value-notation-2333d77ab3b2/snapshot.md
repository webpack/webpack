## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] ident[15,19] whitespace[19,20] ident[20,24] whitespace[24,25] number[25,26]integer whitespace[26,27] number[27,28]integer whitespace[28,29] number[29,30]integer whitespace[30,31] delim[31,32] whitespace[32,33] comment[33,44|35,42|33,35]/* number[44,47]number right-parenthesis[47,48] whitespace[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[2,50]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,49] name="color" name[4,9] value[11,48]
      value: Function[11,48] name="rgb" name[11,14]
        value[0]: Ident[15,19] value="from"
        value[1]: Whitespace[19,20] value=" "
        value[2]: Ident[20,24] value="blue"
        value[3]: Whitespace[24,25] value=" "
        value[4]: Number[25,26] value=0 integer value[25,26]
        value[5]: Whitespace[26,27] value=" "
        value[6]: Number[27,28] value=0 integer value[27,28]
        value[7]: Whitespace[28,29] value=" "
        value[8]: Number[29,30] value=0 integer value[29,30]
        value[9]: Whitespace[30,31] value=" "
        value[10]: Delim[31,32] value="/"
        value[11]: Whitespace[32,33] value=" "
        value[12]: Number[44,47] value=0.5 value[44,47]
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(from blue 0 0 0 / /*comment*/0.5);
}

```

## prints {"mode":"minify"}: code

```
a{color:#00000080}
```

## prints {"mode":"copy"}: code

```
a { color: rgb(from blue 0 0 0 / /*comment*/0.5) }
```
