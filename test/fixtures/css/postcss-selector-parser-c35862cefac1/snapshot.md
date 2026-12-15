## tokenizes: tokens

```
delim[0,1] ident[1,29] left-curly-bracket[29,30] ident[30,35] colon[35,36] ident[36,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[29,40]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,29] value=":hover:focus:active"
    declarations: Declaration[30,39] name="color" name[30,35] value[36,39]
      value: Ident[36,39] value="red"
```

## prints {"mode":"beautify"}: code

```
.\3A hover\3A focus\3A active {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.\3Ahover\3A focus\3A active{color:red}
```

## prints {"mode":"copy"}: code

```
.\3A hover\3A focus\3A active{color:red}
```
