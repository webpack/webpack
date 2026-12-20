## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,8] whitespace[8,9] ident[9,13] whitespace[13,14] ident[14,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="p" name[2,3] value[4,18]
      value[0]: Ident[4,8] value="from"
      value[1]: Whitespace[8,9] value=" "
      value[2]: Ident[9,13] value="from"
      value[3]: Whitespace[13,14] value=" "
      value[4]: Ident[14,18] value="from"
```

## prints {"mode":"beautify"}: code

```
a {
  p: from from from;
}

```

## prints {"mode":"minify"}: code

```
a{p:from from from}
```

## prints {"mode":"copy"}: code

```
a{p:from from from}
```
