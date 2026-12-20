## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,17] colon[17,18] whitespace[18,19] ident[19,22] semicolon[22,23] whitespace[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[2,25]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,22] name="text-box-trim" name[4,17] value[19,22]
      value: Ident[19,22] value="foo"
```

## prints {"mode":"beautify"}: code

```
a {
  text-box-trim: foo;
}

```

## prints {"mode":"minify"}: code

```
a{text-box-trim:foo}
```

## prints {"mode":"copy"}: code

```
a { text-box-trim: foo; }
```
