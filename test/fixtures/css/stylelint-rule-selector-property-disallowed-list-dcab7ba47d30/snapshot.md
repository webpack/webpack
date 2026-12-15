## tokenizes: tokens

```
ident[0,5] whitespace[5,6] delim[6,7] ident[7,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] ident[13,18] colon[18,19] whitespace[19,20] ident[20,23] semicolon[23,24] whitespace[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[11,26]
    prelude[0]: Ident[0,5] value="input"
    prelude[1]: Whitespace[5,6] value=" "
    prelude[2]: Delim[6,7] value="."
    prelude[3]: Ident[7,10] value="foo"
    prelude[4]: Whitespace[10,11] value=" "
    declarations: Declaration[13,23] name="color" name[13,18] value[20,23]
      value: Ident[20,23] value="red"
```

## prints {"mode":"beautify"}: code

```
input .foo {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
input .foo{color:red}
```

## prints {"mode":"copy"}: code

```
input .foo { color: red; }
```
