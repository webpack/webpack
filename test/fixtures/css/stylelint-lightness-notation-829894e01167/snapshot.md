## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] ident[15,19] whitespace[19,20] ident[20,23] whitespace[23,24] percentage[24,27|24,26]integer whitespace[27,28] ident[28,29] whitespace[29,30] ident[30,31] right-parenthesis[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,33] name="color" name[4,9] value[11,32]
      value: Function[11,32] name="lab" name[11,14]
        value[0]: Ident[15,19] value="FROM"
        value[1]: Whitespace[19,20] value=" "
        value[2]: Ident[20,23] value="red"
        value[3]: Whitespace[23,24] value=" "
        value[4]: Percentage[24,27] value=50 integer value[24,26]
        value[5]: Whitespace[27,28] value=" "
        value[6]: Ident[28,29] value="a"
        value[7]: Whitespace[29,30] value=" "
        value[8]: Ident[30,31] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  color: lab(from red 50% a b);
}

```

## prints {"mode":"minify"}: code

```
a{color:lab(from red 50% a b)}
```

## prints {"mode":"copy"}: code

```
a { color: lab(FROM red 50% a b) }
```
