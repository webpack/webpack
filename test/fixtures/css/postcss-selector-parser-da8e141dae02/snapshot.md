## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] delim[5,6] ident[6,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] ident[21,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[14,25]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    prelude[3]: Delim[5,6] value="!"
    prelude[4]: Ident[6,14] value="optional"
    declarations: Declaration[15,24] name="color" name[15,20] value[21,24]
      value: Ident[21,24] value="red"
```

## prints {"mode":"beautify"}: code

```
.foo !optional {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.foo !optional{color:red}
```

## prints {"mode":"copy"}: code

```
.foo !optional{color:red}
```
