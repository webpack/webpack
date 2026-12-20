## tokenizes: tokens

```
ident[0,5] colon[5,6] colon[6,7] ident[7,32] whitespace[32,33] left-curly-bracket[33,34] whitespace[34,35] ident[35,40] colon[40,41] whitespace[41,42] ident[42,46] semicolon[46,47] whitespace[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[33,49]
    prelude[0]: Ident[0,5] value="input"
    prelude[1]: Colon[5,6] value=":"
    prelude[2]: Colon[6,7] value=":"
    prelude[3]: Ident[7,32] value="-webkit-input-placeholder"
    prelude[4]: Whitespace[32,33] value=" "
    declarations: Declaration[35,46] name="color" name[35,40] value[42,46]
      value: Ident[42,46] value="pink"
```

## prints {"mode":"beautify"}: code

```
input::-webkit-input-placeholder {
  color: pink;
}

```

## prints {"mode":"minify"}: code

```
input::-webkit-input-placeholder{color:pink}
```

## prints {"mode":"copy"}: code

```
input::-webkit-input-placeholder { color: pink; }
```
