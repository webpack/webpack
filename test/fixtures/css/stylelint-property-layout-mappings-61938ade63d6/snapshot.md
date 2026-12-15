## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] ident[17,34] semicolon[34,35] whitespace[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[2,37]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,34] name="will-change" name[4,15] value[17,34]
      value: Ident[17,34] value="padding-block-end"
```

## prints {"mode":"beautify"}: code

```
a {
  will-change: padding-block-end;
}

```

## prints {"mode":"minify"}: code

```
a{will-change:padding-block-end}
```

## prints {"mode":"copy"}: code

```
a { will-change: padding-block-end; }
```
