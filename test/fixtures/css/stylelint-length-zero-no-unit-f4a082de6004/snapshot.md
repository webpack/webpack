## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] ident[12,19] colon[19,20] whitespace[20,21] string[21,34|22,33] semicolon[34,35] whitespace[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[10,37]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,9] value="before"
    prelude[4]: Whitespace[9,10] value=" "
    declarations: Declaration[12,34] name="content" name[12,19] value[21,34]
      value: String[21,34] value="0px 0em 0cm" value[22,33]
```

## prints {"mode":"beautify"}: code

```
a::before {
  content: "0px 0em 0cm";
}

```

## prints {"mode":"minify"}: code

```
a:before{content:"0px 0em 0cm"}
```

## prints {"mode":"copy"}: code

```
a::before { content: "0px 0em 0cm"; }
```
