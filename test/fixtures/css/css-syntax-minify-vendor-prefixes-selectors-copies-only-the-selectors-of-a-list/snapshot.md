## tokenizes: tokens

```
delim[0,1] ident[1,2] colon[2,3] colon[3,4] ident[4,15] comma[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] ident[25,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[18,29]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Colon[3,4] value=":"
    prelude[4]: Ident[4,15] value="placeholder"
    prelude[5]: Comma[15,16] value=","
    prelude[6]: Delim[16,17] value="."
    prelude[7]: Ident[17,18] value="b"
    declarations: Declaration[19,28] name="color" name[19,24] value[25,28]
      value: Ident[25,28] value="red"
```

## prints {"mode":"beautify"}: code

```
.a::placeholder,
.b {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a::placeholder,.b{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 40"]}}: code

```
.a::-webkit-input-placeholder{color:red}.a::placeholder,.b{color:red}
```

## prints {"mode":"copy"}: code

```
.a::placeholder,.b{color:red}
```
