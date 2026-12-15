## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,8] whitespace[8,9] left-curly-bracket[9,10] whitespace[10,11] ident[11,16] colon[16,17] whitespace[17,18] ident[18,22] semicolon[22,23] whitespace[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[9,25]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,8] value="after"
    prelude[4]: Whitespace[8,9] value=" "
    declarations: Declaration[11,22] name="color" name[11,16] value[18,22]
      value: Ident[18,22] value="pink"
```

## prints {"mode":"beautify"}: code

```
a::after {
  color: pink;
}

```

## prints {"mode":"minify"}: code

```
a:after{color:pink}
```

## prints {"mode":"copy"}: code

```
a::after { color: pink; }
```
