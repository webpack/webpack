## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,7] whitespace[7,8] left-curly-bracket[8,9] whitespace[9,10] ident[10,15] colon[15,16] whitespace[16,17] ident[17,21] semicolon[21,22] whitespace[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[8,24]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,7] value="after"
    prelude[3]: Whitespace[7,8] value=" "
    declarations: Declaration[10,21] name="color" name[10,15] value[17,21]
      value: Ident[17,21] value="pink"
```

## prints {"mode":"beautify"}: code

```
a:after {
  color: pink;
}

```

## prints {"mode":"minify"}: code

```
a:after{color:pink}
```

## prints {"mode":"copy"}: code

```
a:after { color: pink; }
```
