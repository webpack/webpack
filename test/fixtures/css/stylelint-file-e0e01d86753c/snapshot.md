## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,10] colon[10,11] whitespace[11,12] number[12,13]integer semicolon[13,14] whitespace[14,15] right-curly-bracket[15,16] whitespace[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,16] block[5,16]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,13] name="top" name[7,10] value[12,13]
      value: Number[12,13] value=0 integer value[12,13]
```

## prints {"mode":"beautify"}: code

```
.foo {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
.foo{top:0}
```

## prints {"mode":"copy"}: code

```
.foo { top: 0; }

```
