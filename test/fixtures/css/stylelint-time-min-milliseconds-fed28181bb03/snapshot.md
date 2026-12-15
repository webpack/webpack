## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,21] colon[21,22] whitespace[22,23] ident[23,26] whitespace[26,27] dimension[27,31|27,30|30,31]number whitespace[31,32] ident[32,38] semicolon[38,39] whitespace[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[2,41]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,38] name="-webkit-animation" name[4,21] value[23,38]
      value[0]: Ident[23,26] value="foo"
      value[1]: Whitespace[26,27] value=" "
      value[2]: Dimension[27,31] name="s" value=0.8 name[30,31] value[27,30]
      value[3]: Whitespace[31,32] value=" "
      value[4]: Ident[32,38] value="linear"
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-animation: foo 0.8s linear;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-animation:foo.8s linear}
```

## prints {"mode":"copy"}: code

```
a { -webkit-animation: foo 0.8s linear; }
```
