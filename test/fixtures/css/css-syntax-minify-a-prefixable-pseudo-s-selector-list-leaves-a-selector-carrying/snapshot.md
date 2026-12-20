## tokenizes: tokens

```
delim[0,1] ident[1,2] colon[2,3] colon[3,4] ident[4,15] colon[15,16] ident[16,26] left-curly-bracket[26,27] ident[27,32] colon[32,33] ident[33,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[26,37]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Colon[3,4] value=":"
    prelude[4]: Ident[4,15] value="placeholder"
    prelude[5]: Colon[15,16] value=":"
    prelude[6]: Ident[16,26] value="fullscreen"
    declarations: Declaration[27,36] name="color" name[27,32] value[33,36]
      value: Ident[33,36] value="red"
```

## prints {"mode":"beautify"}: code

```
.a::placeholder:fullscreen {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a::placeholder:fullscreen{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 40","firefox 40"]}}: code

```
.a::placeholder:fullscreen{color:red}
```

## prints {"mode":"copy"}: code

```
.a::placeholder:fullscreen{color:red}
```
