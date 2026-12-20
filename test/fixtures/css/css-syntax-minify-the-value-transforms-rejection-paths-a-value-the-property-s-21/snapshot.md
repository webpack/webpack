## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] ident[7,11] whitespace[11,12] ident[12,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,16] name="mask" name[2,6] value[7,16]
      value[0]: Ident[7,11] value="none"
      value[1]: Whitespace[11,12] value=" "
      value[2]: Ident[12,16] value="none"
```

## prints {"mode":"beautify"}: code

```
a {
  mask: none none;
}

```

## prints {"mode":"minify"}: code

```
a{mask:none none}
```

## prints {"mode":"copy"}: code

```
a{mask:none none}
```
