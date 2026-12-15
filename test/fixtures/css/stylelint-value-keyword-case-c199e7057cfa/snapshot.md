## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] ident[13,18] whitespace[18,19] delim[19,20] ident[20,26] semicolon[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[2,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,26] name="display" name[4,11] value[13,26]
      value[0]: Ident[13,18] value="BLOCK"
      value[1]: Whitespace[18,19] value=" "
      value[2]: Delim[19,20] value="!"
      value[3]: Ident[20,26] value="import"
```

## prints {"mode":"beautify"}: code

```
a {
  display: block !import;
}

```

## prints {"mode":"minify"}: code

```
a{display:block!import}
```

## prints {"mode":"copy"}: code

```
a { display: BLOCK !import; }
```
