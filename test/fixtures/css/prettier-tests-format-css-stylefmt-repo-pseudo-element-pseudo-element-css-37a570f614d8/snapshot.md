## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,7] whitespace[7,9] left-curly-bracket[9,10] whitespace[10,11] ident[11,18] colon[18,19] string[19,21|20,20] whitespace[21,22] right-curly-bracket[22,23] whitespace[23,24] ident[24,25] colon[25,26] colon[26,27] ident[27,33] whitespace[33,35] left-curly-bracket[35,36] whitespace[36,37] ident[37,44] colon[44,45] string[45,47|46,46] whitespace[47,48] right-curly-bracket[48,49] whitespace[49,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules[0]: QualifiedRule[0,23] block[9,23]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,7] value="after"
    prelude[3]: Whitespace[7,9] value="  "
    declarations: Declaration[11,22] name="content" name[11,18] value[19,21]
      value: String[19,21] value[20,20]
  rules[1]: QualifiedRule[24,49] block[35,49]
    prelude[0]: Ident[24,25] value="a"
    prelude[1]: Colon[25,26] value=":"
    prelude[2]: Colon[26,27] value=":"
    prelude[3]: Ident[27,33] value="before"
    prelude[4]: Whitespace[33,35] value="  "
    declarations: Declaration[37,48] name="content" name[37,44] value[45,47]
      value: String[45,47] value[46,46]
```

## prints {"mode":"beautify"}: code

```
a:after {
  content: "";
}
a::before {
  content: "";
}

```

## prints {"mode":"minify"}: code

```
a:after,a:before{content:""}
```

## prints {"mode":"copy"}: code

```
a:after  { content:"" }
a::before  { content:"" }


```
