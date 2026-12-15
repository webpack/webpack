## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,16] colon[16,17] whitespace[17,18] ident[18,21] semicolon[21,22] whitespace[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[2,24]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,21] name="field-sizing" name[4,16] value[18,21]
      value: Ident[18,21] value="bar"
```

## prints {"mode":"beautify"}: code

```
a {
  field-sizing: bar;
}

```

## prints {"mode":"minify"}: code

```
a{field-sizing:bar}
```

## prints {"mode":"copy"}: code

```
a { field-sizing: bar; }
```
