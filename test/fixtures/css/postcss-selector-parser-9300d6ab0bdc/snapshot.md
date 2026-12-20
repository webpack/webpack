## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] delim[3,4] whitespace[4,5] delim[5,6] ident[6,7] left-curly-bracket[7,8] ident[8,13] colon[13,14] ident[14,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[7,18]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,3] value=" "
    prelude[3]: Delim[3,4] value=">"
    prelude[4]: Whitespace[4,5] value=" "
    prelude[5]: Delim[5,6] value="|"
    prelude[6]: Ident[6,7] value="b"
    declarations: Declaration[8,17] name="color" name[8,13] value[14,17]
      value: Ident[14,17] value="red"
```

## prints {"mode":"beautify"}: code

```
.a > |b {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a>|b{color:red}
```

## prints {"mode":"copy"}: code

```
.a > |b{color:red}
```
