## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] url[16,24|20,23] whitespace[24,25] ident[25,34] whitespace[34,35] ident[35,48] semicolon[48,49] whitespace[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: QualifiedRule[0,51] block[2,51]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,48] name="background" name[4,14] value[16,48]
      value[0]: Url[16,24] value="red" value[20,23]
      value[1]: Whitespace[24,25] value=" "
      value[2]: Ident[25,34] value="no-repeat"
      value[3]: Whitespace[34,35] value=" "
      value[4]: Ident[35,48] value="rebeccapurple"
```

## prints {"mode":"beautify"}: code

```
a {
  background: url(red) no-repeat rebeccapurple;
}

```

## prints {"mode":"minify"}: code

```
a{background:url(red)no-repeat#639}
```

## prints {"mode":"copy"}: code

```
a { background: url(red) no-repeat rebeccapurple; }
```
