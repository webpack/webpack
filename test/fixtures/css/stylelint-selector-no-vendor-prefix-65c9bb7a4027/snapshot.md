## tokenizes: tokens

```
ident[0,5] colon[5,6] colon[6,7] ident[7,23] comma[23,24] whitespace[24,25] ident[25,30] colon[30,31] colon[31,32] ident[32,43] whitespace[43,44] left-curly-bracket[44,45] whitespace[45,46] ident[46,51] colon[51,52] whitespace[52,53] ident[53,57] semicolon[57,58] whitespace[58,59] right-curly-bracket[59,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules: QualifiedRule[0,60] block[44,60]
    prelude[0]: Ident[0,5] value="input"
    prelude[1]: Colon[5,6] value=":"
    prelude[2]: Colon[6,7] value=":"
    prelude[3]: Ident[7,23] value="-moz-placeholder"
    prelude[4]: Comma[23,24] value=","
    prelude[5]: Whitespace[24,25] value=" "
    prelude[6]: Ident[25,30] value="input"
    prelude[7]: Colon[30,31] value=":"
    prelude[8]: Colon[31,32] value=":"
    prelude[9]: Ident[32,43] value="placeholder"
    prelude[10]: Whitespace[43,44] value=" "
    declarations: Declaration[46,57] name="color" name[46,51] value[53,57]
      value: Ident[53,57] value="pink"
```

## prints {"mode":"beautify"}: code

```
input::-moz-placeholder,
input::placeholder {
  color: pink;
}

```

## prints {"mode":"minify"}: code

```
input::-moz-placeholder,input::placeholder{color:pink}
```

## prints {"mode":"copy"}: code

```
input::-moz-placeholder, input::placeholder { color: pink; }
```
