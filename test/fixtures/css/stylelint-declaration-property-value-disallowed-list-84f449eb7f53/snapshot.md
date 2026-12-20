## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,37] colon[37,38] whitespace[38,39] ident[39,50] semicolon[50,51] whitespace[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: QualifiedRule[0,53] block[2,53]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,50] name="-webkit-animation-timing-function" name[4,37] value[39,50]
      value: Ident[39,50] value="ease-in-out"
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-animation-timing-function: ease-in-out;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-animation-timing-function:ease-in-out}
```

## prints {"mode":"copy"}: code

```
a { -webkit-animation-timing-function: ease-in-out; }
```
