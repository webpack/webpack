## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] function[15,20|15,19] number[20,21]integer whitespace[21,22] number[22,23]integer whitespace[23,24] number[24,25]integer whitespace[25,26] number[26,27]integer right-parenthesis[27,28] semicolon[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,28] name="clip-path" name[4,13] value[15,28]
      value: Function[15,28] name="rect" name[15,19]
        value[0]: Number[20,21] value=0 integer value[20,21]
        value[1]: Whitespace[21,22] value=" "
        value[2]: Number[22,23] value=0 integer value[22,23]
        value[3]: Whitespace[23,24] value=" "
        value[4]: Number[24,25] value=0 integer value[24,25]
        value[5]: Whitespace[25,26] value=" "
        value[6]: Number[26,27] value=0 integer value[26,27]
```

## prints {"mode":"beautify"}: code

```
a {
  clip-path: rect(0 0 0 0);
}

```

## prints {"mode":"minify"}: code

```
a{clip-path:rect(0 0 0 0)}
```

## prints {"mode":"copy"}: code

```
a { clip-path: rect(0 0 0 0); }
```
