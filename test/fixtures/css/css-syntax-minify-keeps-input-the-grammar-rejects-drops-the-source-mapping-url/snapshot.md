## tokenizes: tokens

```
comment[0,33|2,31|0,2]/* whitespace[33,34] delim[34,35] ident[35,36] left-curly-bracket[36,37] ident[37,42] colon[42,43] ident[43,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[33,47]
  rules: QualifiedRule[34,47] block[36,47]
    prelude[0]: Delim[34,35] value="."
    prelude[1]: Ident[35,36] value="v"
    declarations: Declaration[37,46] name="color" name[37,42] value[43,46]
      value: Ident[43,46] value="red"
```

## prints {"mode":"beautify"}: code

```
/*# sourceMappingURL=a.css.map */
.v {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.v{color:red}
```

## prints {"mode":"copy"}: code

```
/*# sourceMappingURL=a.css.map */
.v{color:red}
```
