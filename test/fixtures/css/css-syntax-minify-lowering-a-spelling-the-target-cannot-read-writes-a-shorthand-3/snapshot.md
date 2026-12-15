## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] dimension[8,12|8,10|10,12]number whitespace[12,13] dimension[13,17|13,15|15,17]number right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="inset" name[2,7] value[8,17]
      value[0]: Dimension[8,12] name="em" value=0.2 name[10,12] value[8,10]
      value[1]: Whitespace[12,13] value=" "
      value[2]: Dimension[13,17] name="em" value=0.4 name[15,17] value[13,15]
```

## prints {"mode":"beautify"}: code

```
a {
  inset: 0.2em 0.4em;
}

```

## prints {"mode":"minify"}: code

```
a{inset:.2em.4em}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 80"]}}: code

```
a{top:.2em;right:.4em;bottom:.2em;left:.4em}
```

## prints {"mode":"copy"}: code

```
a{inset:.2em .4em}
```
