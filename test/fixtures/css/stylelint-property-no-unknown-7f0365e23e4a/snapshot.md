## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,11] colon[11,12] whitespace[12,13] ident[13,17] semicolon[17,18] whitespace[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[5,20]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,17] name="colr" name[7,11] value[13,17]
      value: Ident[13,17] value="blue"
```

## prints {"mode":"beautify"}: code

```
.foo {
  colr: blue;
}

```

## prints {"mode":"minify"}: code

```
.foo{colr:blue}
```

## prints {"mode":"copy"}: code

```
.foo { colr: blue; }
```
