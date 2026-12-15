## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,8] ident[8,18] colon[18,19] whitespace[19,20] ident[20,26] semicolon[26,27] whitespace[27,28] delim[28,29] ident[29,32] whitespace[32,33] left-curly-bracket[33,34] whitespace[34,35] ident[35,45] colon[45,46] whitespace[46,47] ident[47,53] semicolon[53,54] whitespace[54,55] right-curly-bracket[55,56] whitespace[56,57] right-curly-bracket[57,58] end=58
```

## parses: tree

```
Stylesheet[0,58]
  rules: QualifiedRule[0,58] block[5,58]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[8,26] name="text-align" name[8,18] value[20,26]
      value: Ident[20,26] value="center"
    rules: QualifiedRule[28,56] block[33,56]
      prelude[0]: Delim[28,29] value="."
      prelude[1]: Ident[29,32] value="bar"
      prelude[2]: Whitespace[32,33] value=" "
      declarations: Declaration[35,53] name="font-style" name[35,45] value[47,53]
        value: Ident[47,53] value="italic"
```

## prints {"mode":"beautify"}: code

```
.foo {
  text-align: center;
  .bar {
    font-style: italic;
  }
}

```

## prints {"mode":"minify"}: code

```
.foo{text-align:center;.bar{font-style:italic}}
```

## prints {"mode":"copy"}: code

```
.foo {
 text-align: center;
.bar {
font-style: italic;
}
}
```
