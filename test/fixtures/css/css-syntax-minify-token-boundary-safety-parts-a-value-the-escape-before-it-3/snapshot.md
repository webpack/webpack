## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,11] whitespace[11,12] ident[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="b" name[2,3] value[4,13]
      value[0]: Ident[4,11] value="𒍅"
      value[1]: Whitespace[11,12] value="\t"
      value[2]: Ident[12,13] value="c"
```

## prints {"mode":"beautify"}: code

```
a {
  b: \12345
 c;
}

```

## prints {"mode":"minify"}: code

```
a{b:\12345  c}
```

## prints {"mode":"copy"}: code

```
a{b:\12345
	c}
```
