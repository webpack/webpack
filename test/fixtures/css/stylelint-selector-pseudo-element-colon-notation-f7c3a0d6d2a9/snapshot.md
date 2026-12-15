## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] ident[12,17] colon[17,18] whitespace[18,19] ident[19,23] semicolon[23,24] whitespace[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[10,26]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,9] value="bEfOrE"
    prelude[4]: Whitespace[9,10] value=" "
    declarations: Declaration[12,23] name="color" name[12,17] value[19,23]
      value: Ident[19,23] value="pink"
```

## prints {"mode":"beautify"}: code

```
a::before {
  color: pink;
}

```

## prints {"mode":"minify"}: code

```
a:before{color:pink}
```

## prints {"mode":"copy"}: code

```
a::bEfOrE { color: pink; }
```
