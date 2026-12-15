## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,17|11,16] ident[17,21] whitespace[21,22] ident[22,25] whitespace[25,26] ident[26,27] whitespace[27,28] ident[28,29] whitespace[29,30] number[30,32]integer right-parenthesis[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[2,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,34] name="color" name[4,9] value[11,33]
      value: Function[11,33] name="oklch" name[11,16]
        value[0]: Ident[17,21] value="from"
        value[1]: Whitespace[21,22] value=" "
        value[2]: Ident[22,25] value="red"
        value[3]: Whitespace[25,26] value=" "
        value[4]: Ident[26,27] value="l"
        value[5]: Whitespace[27,28] value=" "
        value[6]: Ident[28,29] value="c"
        value[7]: Whitespace[29,30] value=" "
        value[8]: Number[30,32] value=40 integer value[30,32]
```

## prints {"mode":"beautify"}: code

```
a {
  color: oklch(from red l c 40);
}

```

## prints {"mode":"minify"}: code

```
a{color:oklch(from red l c 40)}
```

## prints {"mode":"copy"}: code

```
a { color: oklch(from red l c 40) }
```
