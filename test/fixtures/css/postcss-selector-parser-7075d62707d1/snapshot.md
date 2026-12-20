## tokenizes: tokens

```
ident[0,1] whitespace[1,2] delim[2,3] ident[3,8] delim[8,9] whitespace[9,10] ident[10,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[11,22]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Delim[2,3] value="/"
    prelude[3]: Ident[3,8] value="deep"
    prelude[4]: Delim[8,9] value="/"
    prelude[5]: Whitespace[9,10] value=" "
    prelude[6]: Ident[10,11] value="b"
    declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
      value: Ident[18,21] value="red"
```

## prints {"mode":"beautify"}: code

```
a /dee\p/ b {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a /dee\p/ b{color:red}
```

## prints {"mode":"copy"}: code

```
a /dee\p/ b{color:red}
```
