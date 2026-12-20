## tokenizes: tokens

```
ident[0,5] colon[5,6] colon[6,7] ident[7,23] whitespace[23,24] left-curly-bracket[24,25] whitespace[25,26] ident[26,31] colon[31,32] whitespace[32,33] ident[33,37] semicolon[37,38] whitespace[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[24,40]
    prelude[0]: Ident[0,5] value="input"
    prelude[1]: Colon[5,6] value=":"
    prelude[2]: Colon[6,7] value=":"
    prelude[3]: Ident[7,23] value="-moz-placeholder"
    prelude[4]: Whitespace[23,24] value=" "
    declarations: Declaration[26,37] name="color" name[26,31] value[33,37]
      value: Ident[33,37] value="pink"
```

## prints {"mode":"beautify"}: code

```
input::-moz-placeholder {
  color: pink;
}

```

## prints {"mode":"minify"}: code

```
input::-moz-placeholder{color:pink}
```

## prints {"mode":"copy"}: code

```
input::-moz-placeholder { color: pink; }
```
