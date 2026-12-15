## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] ident[16,36] semicolon[36,37] whitespace[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[2,39]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,36] name="list-style" name[4,14] value[16,36]
      value: Ident[16,36] value="CUSTOM-COUNTER-STYLE"
```

## prints {"mode":"beautify"}: code

```
a {
  list-style: CUSTOM-COUNTER-STYLE;
}

```

## prints {"mode":"minify"}: code

```
a{list-style:CUSTOM-COUNTER-STYLE}
```

## prints {"mode":"copy"}: code

```
a { list-style: CUSTOM-COUNTER-STYLE; }
```
