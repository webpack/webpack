## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,16] whitespace[16,17] delim[17,18] ident[18,28] semicolon[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,28] name="color" name[4,9] value[11,28]
      value[0]: Ident[11,16] value="green"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Delim[17,18] value="!"
      value[3]: Ident[18,28] value="--foo--bar"
```

## prints {"mode":"beautify"}: code

```
a {
  color: green !--foo--bar;
}

```

## prints {"mode":"minify"}: code

```
a{color:green!--foo--bar}
```

## prints {"mode":"copy"}: code

```
a { color: green !--foo--bar; }
```
