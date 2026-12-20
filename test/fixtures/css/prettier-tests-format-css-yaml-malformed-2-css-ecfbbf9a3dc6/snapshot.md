## tokenizes: tokens

```
ident[0,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] ident[9,12] whitespace[12,13] ident[13,16] whitespace[16,18] ident[18,19] whitespace[19,20] left-curly-bracket[20,21] whitespace[21,22] ident[22,27] colon[27,28] ident[28,32] whitespace[32,33] right-curly-bracket[33,34] whitespace[34,36] ident[36,39] whitespace[39,41] delim[41,42] ident[42,43] whitespace[43,44] left-curly-bracket[44,45] whitespace[45,46] ident[46,51] colon[51,52] ident[52,55] whitespace[55,56] right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules[0]: QualifiedRule[0,34] block[20,34]
    prelude[0]: Ident[0,3] value="---"
    prelude[1]: Whitespace[3,4] value="\n"
    prelude[2]: Ident[4,7] value="foo"
    prelude[3]: Colon[7,8] value=":"
    prelude[4]: Whitespace[8,9] value=" "
    prelude[5]: Ident[9,12] value="bar"
    prelude[6]: Whitespace[12,13] value="\n"
    prelude[7]: Ident[13,16] value="---"
    prelude[8]: Whitespace[16,18] value="\n\n"
    prelude[9]: Ident[18,19] value="a"
    prelude[10]: Whitespace[19,20] value=" "
    declarations: Declaration[22,33] name="color" name[22,27] value[28,32]
      value: Ident[28,32] value="blue"
  rules[1]: QualifiedRule[36,57] block[44,57]
    prelude[0]: Ident[36,39] value="---"
    prelude[1]: Whitespace[39,41] value="\n\n"
    prelude[2]: Delim[41,42] value="."
    prelude[3]: Ident[42,43] value="b"
    prelude[4]: Whitespace[43,44] value=" "
    declarations: Declaration[46,56] name="color" name[46,51] value[52,55]
      value: Ident[52,55] value="red"
```

## prints {"mode":"beautify"}: code

```
--- foo: bar --- a {
  color: blue;
}

--- .b {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
--- foo: bar --- a{color:blue}--- .b{color:red}
```

## prints {"mode":"copy"}: code

```
---
foo: bar
---

a {
color:blue
}

---

.b {
color:red
}
```
