## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,18|11,17] ident[18,24] right-parenthesis[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[2,27]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,26] name="inset" name[4,9] value[11,25]
      value: Function[11,25] name="anchor" name[11,17]
        value: Ident[18,24] value="center"
```

## prints {"mode":"beautify"}: code

```
a {
  inset: anchor(center);
}

```

## prints {"mode":"minify"}: code

```
a{inset:anchor(center)}
```

## prints {"mode":"copy"}: code

```
a { inset: anchor(center) }
```
