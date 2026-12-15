## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] ident[18,27] whitespace[27,28] ident[28,33] whitespace[33,34] ident[34,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[1,43]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,42] name="text-decoration" name[2,17] value[18,42]
      value[0]: Ident[18,27] value="underline"
      value[1]: Whitespace[27,28] value=" "
      value[2]: Ident[28,33] value="solid"
      value[3]: Whitespace[33,34] value=" "
      value[4]: Ident[34,42] value="overline"
```

## prints {"mode":"beautify"}: code

```
a {
  text-decoration: underline solid overline;
}

```

## prints {"mode":"minify"}: code

```
a{text-decoration:underline solid overline}
```

## prints {"mode":"copy"}: code

```
a{text-decoration:underline solid overline}
```
