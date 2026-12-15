## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,25|11,24] right-parenthesis[25,26] semicolon[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[2,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,26] name="color" name[4,9] value[11,26]
      value: Function[11,26] name="sOmE-FuNcTiOn" name[11,24]
```

## prints {"mode":"beautify"}: code

```
a {
  color: some-function();
}

```

## prints {"mode":"minify"}: code

```
a{color:some-function()}
```

## prints {"mode":"copy"}: code

```
a { color: sOmE-FuNcTiOn(); }
```
