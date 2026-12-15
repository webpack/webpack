## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] dimension[9,14|9,10|10,14]integer dimension[14,20|14,17|17,20]number whitespace[20,21] dimension[21,25|21,22|22,25]integer right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,25] name="margin" name[2,8] value[9,25]
      value[0]: Dimension[9,14] name="em-0" value=0 integer name[10,14] value[9,10]
      value[1]: Dimension[14,20] name="rem" value=0.25 name[17,20] value[14,17]
      value[2]: Whitespace[20,21] value=" "
      value[3]: Dimension[21,25] name="rem" value=0 integer name[22,25] value[21,22]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 0em-0 0.25rem 0rem;
}

```

## prints {"mode":"minify"}: code

```
a{margin:0em-0.25rem 0}
```

## prints {"environment":{"browsers":["safari 15"]},"mode":"minify"}: code

```
a{margin:0em-0.25rem 0}
```

## prints {"mode":"copy"}: code

```
a{margin:0em-0.25rem 0rem}
```
