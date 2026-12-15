## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] dimension[6,9|6,7|7,9]integer whitespace[9,11] dimension[11,14|11,12|12,14]integer right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[1,15]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,14] name="--x" name[2,5] value[6,14]
      value[0]: Dimension[6,9] name="px" value=1 integer name[7,9] value[6,7]
      value[1]: Whitespace[9,11] value="\n\t"
      value[2]: Dimension[11,14] name="px" value=2 integer name[12,14] value[11,12]
```

## prints {"mode":"beautify"}: code

```
a {
  --x: 1px
	2px;
}

```

## prints {"mode":"minify"}: code

```
a{--x:1px 2px}
```

## prints {"mode":"copy"}: code

```
a{--x:1px
	2px}
```
