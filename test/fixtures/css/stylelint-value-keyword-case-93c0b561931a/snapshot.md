## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] ident[13,18] semicolon[18,19] whitespace[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[2,21]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,18] name="display" name[4,11] value[13,18]
      value: Ident[13,18] value="BLOCK"
```

## prints {"mode":"beautify"}: code

```
a {
  display: block;
}

```

## prints {"mode":"minify"}: code

```
a{display:block}
```

## prints {"mode":"copy"}: code

```
a { display: BLOCK; }
```
