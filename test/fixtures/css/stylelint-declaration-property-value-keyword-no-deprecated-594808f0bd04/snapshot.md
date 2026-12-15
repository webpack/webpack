## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,24] semicolon[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[2,27]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,24] name="width" name[4,9] value[11,24]
      value: Ident[11,24] value="min-intrinsic"
```

## prints {"mode":"beautify"}: code

```
a {
  width: min-intrinsic;
}

```

## prints {"mode":"minify"}: code

```
a{width:min-intrinsic}
```

## prints {"mode":"copy"}: code

```
a { width: min-intrinsic; }
```
