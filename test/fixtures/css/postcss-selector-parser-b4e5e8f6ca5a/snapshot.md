## tokenizes: tokens

```
ident[0,3] whitespace[3,4] delim[4,5] whitespace[5,6] ident[6,8] whitespace[8,9] ident[9,13] left-curly-bracket[13,14] ident[14,19] colon[19,20] ident[20,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[13,24]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Whitespace[3,4] value=" "
    prelude[2]: Delim[4,5] value=">"
    prelude[3]: Whitespace[5,6] value=" "
    prelude[4]: Ident[6,8] value="h1"
    prelude[5]: Whitespace[8,9] value=" "
    prelude[6]: Ident[9,13] value="span"
    declarations: Declaration[14,23] name="color" name[14,19] value[20,23]
      value: Ident[20,23] value="red"
```

## prints {"mode":"beautify"}: code

```
div > h1 span {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
div>h1 span{color:red}
```

## prints {"mode":"copy"}: code

```
div > h1 span{color:red}
```
