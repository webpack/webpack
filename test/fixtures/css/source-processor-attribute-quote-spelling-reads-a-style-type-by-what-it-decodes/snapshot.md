## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] left-curly-bracket[3,4] whitespace[4,6] ident[6,11] whitespace[11,12] colon[12,13] whitespace[13,14] ident[14,17] whitespace[17,18] semicolon[18,19] whitespace[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[3,21]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,3] value=" "
    declarations: Declaration[6,18] name="color" name[6,11] value[14,17]
      value: Ident[14,17] value="red"
```

## prints {"mode":"beautify"}: code

```
.a {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a{color:red}
```

## prints {"mode":"copy"}: code

```
.a {  color : red ; }
```
