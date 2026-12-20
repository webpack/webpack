## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] delim[4,5] whitespace[5,6] ident[6,9] whitespace[9,10] delim[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="p" name[2,3] value[4,11]
      value[0]: Delim[4,5] value="?"
      value[1]: Whitespace[5,6] value=" "
      value[2]: Ident[6,9] value="foo"
      value[3]: Whitespace[9,10] value=" "
      value[4]: Delim[10,11] value="?"
```

## prints {"mode":"beautify"}: code

```
a {
  p: ? foo ?;
}

```

## prints {"mode":"minify"}: code

```
a{p:?foo?}
```

## prints {"mode":"copy"}: code

```
a{p:? foo ?}
```
