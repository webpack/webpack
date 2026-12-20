## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,7] whitespace[7,8] ident[8,9] right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[1,10]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,9] name="b" name[2,3] value[4,9]
      value[0]: Ident[4,7] value="\u0004"
      value[1]: Whitespace[7,8] value="\t"
      value[2]: Ident[8,9] value="c"
```

## prints {"mode":"beautify"}: code

```
a {
  b: \4
 c;
}

```

## prints {"mode":"minify"}: code

```
a{b:\4  c}
```

## prints {"mode":"copy"}: code

```
a{b:\4
	c}
```
