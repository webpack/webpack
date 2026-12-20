## tokenizes: tokens

```
delim[0,1] ident[1,4] delim[4,5] left-curly-bracket[5,6] ident[6,11] colon[11,12] ident[12,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[5,16]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Delim[4,5] value="|"
    declarations: Declaration[6,15] name="color" name[6,11] value[12,15]
      value: Ident[12,15] value="red"
```

## prints {"mode":"beautify"}: code

```
.foo| {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.foo|{color:red}
```

## prints {"mode":"copy"}: code

```
.foo|{color:red}
```
