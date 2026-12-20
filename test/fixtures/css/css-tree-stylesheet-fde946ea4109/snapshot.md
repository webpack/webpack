## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] delim[11,12] whitespace[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[2,14]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,13] name="color" name[4,9] value[11,12]
      value: Delim[11,12] value="#"
```

## prints {"mode":"beautify"}: code

```
a {
  color: #;
}

```

## prints {"mode":"minify"}: code

```
a{color:#}
```

## prints {"mode":"copy"}: code

```
a { color: # }
```
