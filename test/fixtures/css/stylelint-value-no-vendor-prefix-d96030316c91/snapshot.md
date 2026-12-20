## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,14] colon[14,15] whitespace[15,16] ident[16,24] semicolon[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[5,27]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,24] name="display" name[7,14] value[16,24]
      value: Ident[16,24] value="-moz-box"
```

## prints {"mode":"beautify"}: code

```
.foo {
  display: -moz-box;
}

```

## prints {"mode":"minify"}: code

```
.foo{display:-moz-box}
```

## prints {"mode":"copy"}: code

```
.foo { display: -moz-box; }
```
