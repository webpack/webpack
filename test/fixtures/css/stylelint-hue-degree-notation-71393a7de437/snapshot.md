## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] ident[15,19] whitespace[19,20] ident[20,23] whitespace[23,24] number[24,26]integer whitespace[26,27] ident[27,28] whitespace[28,29] ident[29,30] right-parenthesis[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,32] name="color" name[4,9] value[11,31]
      value: Function[11,31] name="hsl" name[11,14]
        value[0]: Ident[15,19] value="from"
        value[1]: Whitespace[19,20] value=" "
        value[2]: Ident[20,23] value="red"
        value[3]: Whitespace[23,24] value=" "
        value[4]: Number[24,26] value=10 integer value[24,26]
        value[5]: Whitespace[26,27] value=" "
        value[6]: Ident[27,28] value="s"
        value[7]: Whitespace[28,29] value=" "
        value[8]: Ident[29,30] value="l"
```

## prints {"mode":"beautify"}: code

```
a {
  color: hsl(from red 10 s l);
}

```

## prints {"mode":"minify"}: code

```
a{color:hsl(from red 10 s l)}
```

## prints {"mode":"copy"}: code

```
a { color: hsl(from red 10 s l) }
```
