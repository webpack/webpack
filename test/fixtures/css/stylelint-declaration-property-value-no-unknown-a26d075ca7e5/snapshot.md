## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] ident[17,20] semicolon[20,21] whitespace[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[2,23]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,20] name="anchor-name" name[4,15] value[17,20]
      value: Ident[17,20] value="foo"
```

## prints {"mode":"beautify"}: code

```
a {
  anchor-name: foo;
}

```

## prints {"mode":"minify"}: code

```
a{anchor-name:foo}
```

## prints {"mode":"copy"}: code

```
a { anchor-name: foo; }
```
