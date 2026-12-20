## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,12] colon[12,13] whitespace[13,14] ident[14,18] semicolon[18,19] whitespace[19,20] right-curly-bracket[20,21] whitespace[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,21] block[5,21]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,18] name="color" name[7,12] value[14,18]
      value: Ident[14,18] value="pink"
```

## prints {"mode":"beautify"}: code

```
.foo {
  color: pink;
}

```

## prints {"mode":"minify"}: code

```
.foo{color:pink}
```

## prints {"mode":"copy"}: code

```
.foo { color: pink; }

```
