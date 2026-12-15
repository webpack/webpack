## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] ident[9,16] whitespace[16,17] ident[17,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="margin" name[2,8] value[9,24]
      value[0]: Ident[9,16] value="INHERIT"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Ident[17,24] value="INHERIT"
```

## prints {"mode":"beautify"}: code

```
a {
  margin: inherit inherit;
}

```

## prints {"mode":"minify"}: code

```
a{margin:INHERIT INHERIT}
```

## prints {"mode":"copy"}: code

```
a{margin:INHERIT INHERIT}
```
