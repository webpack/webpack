## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,20] colon[20,21] ident[21,37] whitespace[37,38] dimension[38,42|38,41|41,42]number whitespace[42,43] ident[43,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[1,48]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,47] name="-webkit-transition" name[2,20] value[21,47]
      value[0]: Ident[21,37] value="background-color"
      value[1]: Whitespace[37,38] value=" "
      value[2]: Dimension[38,42] name="s" value=0.25 name[41,42] value[38,41]
      value[3]: Whitespace[42,43] value=" "
      value[4]: Ident[43,47] value="ease"
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-transition: background-color 0.25s ease;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-transition:background-color.25s}
```

## prints {"mode":"copy"}: code

```
a{-webkit-transition:background-color .25s ease}
```
