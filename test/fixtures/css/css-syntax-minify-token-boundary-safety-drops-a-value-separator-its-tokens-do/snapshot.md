## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] dimension[10,15|10,13|13,15]number whitespace[15,16] dimension[16,21|16,19|19,21]number right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="padding" name[2,9] value[10,21]
      value[0]: Dimension[10,15] name="em" value=0.35 name[13,15] value[10,13]
      value[1]: Whitespace[15,16] value=" "
      value[2]: Dimension[16,21] name="em" value=0.75 name[19,21] value[16,19]
```

## prints {"mode":"beautify"}: code

```
a {
  padding: 0.35em 0.75em;
}

```

## prints {"mode":"minify"}: code

```
a{padding:.35em.75em}
```

## prints {"mode":"copy"}: code

```
a{padding:.35em .75em}
```
