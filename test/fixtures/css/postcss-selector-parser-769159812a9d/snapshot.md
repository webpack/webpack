## tokenizes: tokens

```
delim[0,1] whitespace[1,2] ident[2,4] left-curly-bracket[4,5] ident[5,10] colon[10,11] ident[11,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[4,15]
    prelude[0]: Delim[0,1] value="&"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Ident[2,4] value="h1"
    declarations: Declaration[5,14] name="color" name[5,10] value[11,14]
      value: Ident[11,14] value="red"
```

## prints {"mode":"beautify"}: code

```
& h1 {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
& h1{color:red}
```

## prints {"mode":"copy"}: code

```
& h1{color:red}
```
