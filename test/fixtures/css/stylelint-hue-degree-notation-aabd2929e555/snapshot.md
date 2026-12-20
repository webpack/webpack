## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,17|11,16] ident[17,21] whitespace[21,22] ident[22,25] whitespace[25,26] number[26,27]integer whitespace[27,28] number[28,29]integer whitespace[29,30] dimension[30,34|30,31|31,34]integer right-parenthesis[34,35] whitespace[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[2,37]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,36] name="color" name[4,9] value[11,35]
      value: Function[11,35] name="oklch" name[11,16]
        value[0]: Ident[17,21] value="from"
        value[1]: Whitespace[21,22] value=" "
        value[2]: Ident[22,25] value="red"
        value[3]: Whitespace[25,26] value=" "
        value[4]: Number[26,27] value=1 integer value[26,27]
        value[5]: Whitespace[27,28] value=" "
        value[6]: Number[28,29] value=1 integer value[28,29]
        value[7]: Whitespace[29,30] value=" "
        value[8]: Dimension[30,34] name="deg" value=1 integer name[31,34] value[30,31]
```

## prints {"mode":"beautify"}: code

```
a {
  color: oklch(from red 1 1 1deg);
}

```

## prints {"mode":"minify"}: code

```
a{color:oklch(from red 1 1 1deg)}
```

## prints {"mode":"copy"}: code

```
a { color: oklch(from red 1 1 1deg) }
```
