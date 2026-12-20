## tokenizes: tokens

```
delim[0,1] ident[1,8] left-curly-bracket[8,9] ident[9,14] colon[14,15] ident[15,18] right-curly-bracket[18,19] delim[19,20] ident[20,24] left-curly-bracket[24,25] ident[25,30] colon[30,31] ident[31,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules[0]: QualifiedRule[0,19] block[8,19]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,8] value="gone.x"
    declarations: Declaration[9,18] name="color" name[9,14] value[15,18]
      value: Ident[15,18] value="red"
  rules[1]: QualifiedRule[19,36] block[24,36]
    prelude[0]: Delim[19,20] value="."
    prelude[1]: Ident[20,24] value="kept"
    declarations: Declaration[25,35] name="color" name[25,30] value[31,35]
      value: Ident[31,35] value="blue"
```

## prints {"mode":"beautify"}: code

```
.gone\.x {
  color: red;
}
.kept {
  color: blue;
}

```

## prints {"mode":"minify"}: code

```
.gone\.x{color:red}.kept{color:blue}
```

## prints {"mode":"minify","unusedSymbols":["gone.x"]}: code

```
.kept{color:blue}
```

## prints {"mode":"copy"}: code

```
.gone\.x{color:red}.kept{color:blue}
```
