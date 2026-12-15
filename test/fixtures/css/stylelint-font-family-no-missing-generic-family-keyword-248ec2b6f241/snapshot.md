## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] ident[10,14] whitespace[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[2,16]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,15] name="font" name[4,8] value[10,14]
      value: Ident[10,14] value="baz7"
```

## prints {"mode":"beautify"}: code

```
a {
  font: baz7;
}

```

## prints {"mode":"minify"}: code

```
a{font:baz7}
```

## prints {"mode":"copy"}: code

```
a { font: baz7 }
```
