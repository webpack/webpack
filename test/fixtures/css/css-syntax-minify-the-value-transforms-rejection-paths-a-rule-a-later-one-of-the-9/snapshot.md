## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,14] colon[14,15] ident[15,18] right-curly-bracket[18,19] ident[19,20] left-curly-bracket[20,21] ident[21,22] colon[22,23] number[23,24]integer right-curly-bracket[24,25] ident[25,26] left-curly-bracket[26,27] ident[27,39] colon[39,40] function[40,44|40,43] ident[44,47] right-parenthesis[47,48] semicolon[48,49] ident[49,55] colon[55,56] ident[56,62] right-curly-bracket[62,63] end=63
```

## parses: tree

```
Stylesheet[0,63]
  rules[0]: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="border-color" name[2,14] value[15,18]
      value: Ident[15,18] value="red"
  rules[1]: QualifiedRule[19,25] block[20,25]
    prelude: Ident[19,20] value="b"
    declarations: Declaration[21,24] name="x" name[21,22] value[23,24]
      value: Number[23,24] value=1 integer value[23,24]
  rules[2]: QualifiedRule[25,63] block[26,63]
    prelude: Ident[25,26] value="a"
    declarations[0]: Declaration[27,48] name="border-color" name[27,39] value[40,48]
      value: Function[40,48] name="var" name[40,43]
        value: Ident[44,47] value="--x"
    declarations[1]: Declaration[49,62] name="border" name[49,55] value[56,62]
      value: Ident[56,62] value="revert"
```

## prints {"mode":"beautify"}: code

```
a {
  border-color: red;
}
b {
  x: 1;
}
a {
  border-color: var(--x);
  border: revert;
}

```

## prints {"mode":"minify"}: code

```
a{border-color:red}b{x:1}a{border-color:var(--x);border:revert}
```

## prints {"mode":"copy"}: code

```
a{border-color:red}b{x:1}a{border-color:var(--x);border:revert}
```
