## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,30] colon[30,31] whitespace[31,32] dimension[32,38|32,37|37,38]number semicolon[38,39] whitespace[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[2,41]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,38] name="-webkit-animation-duration" name[4,30] value[32,38]
      value: Dimension[32,38] name="s" value=0.009 name[37,38] value[32,37]
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-animation-duration: 0.009s;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-animation-duration:9ms}
```

## prints {"mode":"copy"}: code

```
a { -webkit-animation-duration: 0.009s; }
```
