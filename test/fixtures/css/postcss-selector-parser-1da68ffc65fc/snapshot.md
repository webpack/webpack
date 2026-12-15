## tokenizes: tokens

```
delim[0,1] ident[1,3] left-curly-bracket[3,4] ident[4,9] colon[9,10] ident[10,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[3,14]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,3] value="☺☃"
    declarations: Declaration[4,13] name="color" name[4,9] value[10,13]
      value: Ident[10,13] value="red"
```

## prints {"mode":"beautify"}: code

```
.☺☃ {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.☺☃{color:red}
```

## prints {"mode":"copy"}: code

```
.☺☃{color:red}
```
