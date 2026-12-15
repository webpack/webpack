## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,15] semicolon[15,16] whitespace[16,17] left-curly-bracket[17,18] whitespace[18,19] delim[19,20] colon[20,21] ident[21,26] whitespace[26,27] left-curly-bracket[27,28] whitespace[28,29] ident[29,34] colon[34,35] whitespace[35,36] ident[36,42] semicolon[42,43] whitespace[43,44] right-curly-bracket[44,45] whitespace[45,46] right-curly-bracket[46,47] whitespace[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[2,49]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,15] name="color" name[4,9] value[11,15]
      value: Ident[11,15] value="pink"
    rules: QualifiedRule[17,47] block[17,47]
      rules: QualifiedRule[19,45] block[27,45]
        prelude[0]: Delim[19,20] value="&"
        prelude[1]: Colon[20,21] value=":"
        prelude[2]: Ident[21,26] value="hover"
        prelude[3]: Whitespace[26,27] value=" "
        declarations: Declaration[29,42] name="color" name[29,34] value[36,42]
          value: Ident[36,42] value="orange"
```

## prints {"mode":"beautify"}: code

```
a {
  color: pink;
   {
    &:hover {
      color: orange;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{color:pink;{&:hover{color:orange}}}
```

## prints {"mode":"copy"}: code

```
a { color: pink; { &:hover { color: orange; } } }
```
