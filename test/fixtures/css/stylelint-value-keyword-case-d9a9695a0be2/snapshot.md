## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,7] whitespace[7,8] left-curly-bracket[8,9] whitespace[9,10] ident[10,17] colon[17,18] whitespace[18,19] ident[19,24] semicolon[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[8,27]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,7] value="other"
    prelude[3]: Whitespace[7,8] value=" "
    declarations: Declaration[10,24] name="display" name[10,17] value[19,24]
      value: Ident[19,24] value="block"
```

## prints {"mode":"beautify"}: code

```
a:other {
  display: block;
}

```

## prints {"mode":"minify"}: code

```
a:other{display:block}
```

## prints {"mode":"copy"}: code

```
a:other { display: block; }
```
