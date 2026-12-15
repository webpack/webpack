## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] ident[7,11] whitespace[11,12] ident[12,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="mask" name[2,6] value[7,21]
      value[0]: Ident[7,11] value="none"
      value[1]: Whitespace[11,12] value=" "
      value[2]: Ident[12,21] value="luminance"
```

## prints {"mode":"beautify"}: code

```
a {
  mask: none luminance;
}

```

## prints {"mode":"minify"}: code

```
a{mask:luminance}
```

## prints {"mode":"copy"}: code

```
a{mask:none luminance}
```
