## tokenizes: tokens

```
delim[0,1] ident[1,5] colon[5,6] ident[6,11] whitespace[11,12] left-curly-bracket[12,13] whitespace[13,14] ident[14,19] colon[19,20] whitespace[20,21] ident[21,24] semicolon[24,25] whitespace[25,26] right-curly-bracket[26,27] whitespace[27,28] delim[28,29] ident[29,35] whitespace[35,36] left-curly-bracket[36,37] whitespace[37,38] ident[38,43] colon[43,44] whitespace[44,45] ident[45,48] semicolon[48,49] whitespace[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules[0]: QualifiedRule[0,27] block[12,27]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,5] value="menu"
    prelude[2]: Colon[5,6] value=":"
    prelude[3]: Ident[6,11] value="hover"
    prelude[4]: Whitespace[11,12] value=" "
    declarations: Declaration[14,24] name="color" name[14,19] value[21,24]
      value: Ident[21,24] value="red"
  rules[1]: QualifiedRule[28,51] block[36,51]
    prelude[0]: Delim[28,29] value="."
    prelude[1]: Ident[29,35] value="burger"
    prelude[2]: Whitespace[35,36] value=" "
    declarations: Declaration[38,48] name="color" name[38,43] value[45,48]
      value: Ident[45,48] value="red"
```

## prints {"mode":"beautify"}: code

```
.menu:hover {
  color: red;
}
.burger {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.burger,.menu:hover{color:red}
```

## prints {"mode":"copy"}: code

```
.menu:hover { color: red; } .burger { color: red; }
```
