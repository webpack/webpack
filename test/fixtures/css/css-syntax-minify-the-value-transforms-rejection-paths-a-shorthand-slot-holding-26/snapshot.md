## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] url[7,17|11,16] whitespace[17,18] ident[18,30] whitespace[30,31] ident[31,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[1,35]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,34] name="mask" name[2,6] value[7,34]
      value[0]: Url[7,17] value="a.svg" value[11,16]
      value[1]: Whitespace[17,18] value=" "
      value[2]: Ident[18,30] value="match-source"
      value[3]: Whitespace[30,31] value=" "
      value[4]: Ident[31,34] value="add"
```

## prints {"mode":"beautify"}: code

```
a {
  mask: url(a.svg) match-source add;
}

```

## prints {"mode":"minify"}: code

```
a{mask:url(a.svg)}
```

## prints {"mode":"copy"}: code

```
a{mask:url(a.svg) match-source add}
```
