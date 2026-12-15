## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] ident[22,26] whitespace[26,27] ident[27,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[1,34]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,33] name="background-position" name[2,21] value[22,33]
      value[0]: Ident[22,26] value="left"
      value[1]: Whitespace[26,27] value=" "
      value[2]: Ident[27,33] value="bottom"
```

## prints {"mode":"beautify"}: code

```
a {
  background-position: left bottom;
}

```

## prints {"mode":"minify"}: code

```
a{background-position:0%100%}
```

## prints {"mode":"copy"}: code

```
a{background-position:left bottom}
```
