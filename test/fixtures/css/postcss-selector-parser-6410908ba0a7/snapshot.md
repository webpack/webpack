## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,6] delim[6,7] ident[7,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[15,26]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,6] value="link"
    prelude[3]: Delim[6,7] value="."
    prelude[4]: Ident[7,15] value="external"
    declarations: Declaration[16,25] name="color" name[16,21] value[22,25]
      value: Ident[22,25] value="red"
```

## prints {"mode":"beautify"}: code

```
a:link.external {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a:link.external{color:red}
```

## prints {"mode":"copy"}: code

```
a:link.external{color:red}
```
