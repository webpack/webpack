## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] ident[12,19] colon[19,20] whitespace[20,21] string[21,29|22,28] semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[10,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,9] value="before"
    prelude[4]: Whitespace[9,10] value=" "
    declarations: Declaration[12,29] name="content" name[12,19] value[21,29]
      value: String[21,29] value="#ababa" value[22,28]
```

## prints {"mode":"beautify"}: code

```
a::before {
  content: "#ababa";
}

```

## prints {"mode":"minify"}: code

```
a:before{content:"#ababa"}
```

## prints {"mode":"copy"}: code

```
a::before { content: "#ababa"; }
```
