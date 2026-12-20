## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,31] colon[31,32] whitespace[32,33] ident[33,40] semicolon[40,41] whitespace[41,42] ident[42,60] colon[60,61] whitespace[61,62] ident[62,69] whitespace[69,70] dimension[70,72|70,71|71,72]integer whitespace[72,73] ident[73,79] semicolon[79,80] whitespace[80,81] right-curly-bracket[81,82] end=82
```

## parses: tree

```
Stylesheet[0,82]
  rules: QualifiedRule[0,82] block[2,82]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,40] name="-webkit-transition-property" name[4,31] value[33,40]
      value: Ident[33,40] value="opacity"
    declarations[1]: Declaration[42,79] name="-webkit-transition" name[42,60] value[62,79]
      value[0]: Ident[62,69] value="opacity"
      value[1]: Whitespace[69,70] value=" "
      value[2]: Dimension[70,72] name="s" value=1 integer name[71,72] value[70,71]
      value[3]: Whitespace[72,73] value=" "
      value[4]: Ident[73,79] value="linear"
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-transition-property: opacity;
  -webkit-transition: opacity 1s linear;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-transition-property:opacity;-webkit-transition:opacity 1s linear}
```

## prints {"mode":"copy"}: code

```
a { -webkit-transition-property: opacity; -webkit-transition: opacity 1s linear; }
```
