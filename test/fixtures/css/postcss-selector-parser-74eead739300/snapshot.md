## tokenizes: tokens

```
whitespace[0,2] at-keyword[2,8|3,8] left-curly-bracket[8,9] ident[9,14] colon[14,15] ident[15,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: AtRule[2,19] name="media" name[3,8] block[8,19]
    declarations: Declaration[9,18] name="color" name[9,14] value[15,18]
      value: Ident[15,18] value="red"
```

## prints {"mode":"beautify"}: code

```
@media {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
@media{color:red}
```

## prints {"mode":"copy"}: code

```
  @media{color:red}
```
