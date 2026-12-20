## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] ident[13,19] whitespace[19,20] ident[20,24] whitespace[24,25] ident[25,29] semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[2,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,29] name="display" name[4,11] value[13,29]
      value[0]: Ident[13,19] value="inline"
      value[1]: Whitespace[19,20] value=" "
      value[2]: Ident[20,24] value="flow"
      value[3]: Whitespace[24,25] value=" "
      value[4]: Ident[25,29] value="root"
```

## prints {"mode":"beautify"}: code

```
a {
  display: inline flow root;
}

```

## prints {"mode":"minify"}: code

```
a{display:inline flow root}
```

## prints {"mode":"copy"}: code

```
a { display: inline flow root; }
```
