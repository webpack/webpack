## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] dimension[9,16|9,11|11,16]integer semicolon[16,17] whitespace[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[2,19]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,16] name="top" name[4,7] value[9,16]
      value: Dimension[9,16] name="--foo" value=10 integer name[11,16] value[9,11]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 10--foo;
}

```

## prints {"mode":"minify"}: code

```
a{top:10--foo}
```

## prints {"mode":"copy"}: code

```
a { top: 10--foo; }
```
