## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] ident[13,24] semicolon[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[2,27]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,24] name="display" name[4,11] value[13,24]
      value: Ident[13,24] value="SUPER-BLOCK"
```

## prints {"mode":"beautify"}: code

```
a {
  display: super-block;
}

```

## prints {"mode":"minify"}: code

```
a{display:super-block}
```

## prints {"mode":"copy"}: code

```
a { display: SUPER-BLOCK; }
```
