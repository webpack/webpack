## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] dimension[6,10|6,8|8,10]number whitespace[10,11] dimension[11,15|11,13|13,15]number right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,15] name="--x" name[2,5] value[6,15]
      value[0]: Dimension[6,10] name="em" value=0.5 name[8,10] value[6,8]
      value[1]: Whitespace[10,11] value=" "
      value[2]: Dimension[11,15] name="em" value=0.5 name[13,15] value[11,13]
```

## prints {"mode":"beautify"}: code

```
a {
  --x: .5em .5em;
}

```

## prints {"mode":"minify"}: code

```
a{--x:.5em .5em}
```

## prints {"mode":"copy"}: code

```
a{--x:.5em .5em}
```
