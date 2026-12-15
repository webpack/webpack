## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,17|11,16] ident[17,21] whitespace[21,22] ident[22,26] whitespace[26,27] ident[27,37] whitespace[37,38] number[38,39]integer whitespace[39,40] number[40,41]integer whitespace[41,42] number[42,43]integer whitespace[43,44] delim[44,45] whitespace[45,46] number[46,49]number right-parenthesis[49,50] whitespace[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: QualifiedRule[0,52] block[2,52]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,51] name="color" name[4,9] value[11,50]
      value: Function[11,50] name="color" name[11,16]
        value[0]: Ident[17,21] value="from"
        value[1]: Whitespace[21,22] value=" "
        value[2]: Ident[22,26] value="blue"
        value[3]: Whitespace[26,27] value=" "
        value[4]: Ident[27,37] value="display-p3"
        value[5]: Whitespace[37,38] value=" "
        value[6]: Number[38,39] value=0 integer value[38,39]
        value[7]: Whitespace[39,40] value=" "
        value[8]: Number[40,41] value=0 integer value[40,41]
        value[9]: Whitespace[41,42] value=" "
        value[10]: Number[42,43] value=0 integer value[42,43]
        value[11]: Whitespace[43,44] value=" "
        value[12]: Delim[44,45] value="/"
        value[13]: Whitespace[45,46] value=" "
        value[14]: Number[46,49] value=0.5 value[46,49]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color(from blue display-p3 0 0 0 / 0.5);
}

```

## prints {"mode":"minify"}: code

```
a{color:#00000080}
```

## prints {"mode":"copy"}: code

```
a { color: color(from blue display-p3 0 0 0 / 0.5) }
```
