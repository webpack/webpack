## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] ident[10,16] whitespace[16,17] ident[17,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="display" name[2,9] value[10,26]
      value[0]: Ident[10,16] value="inline"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Ident[17,26] value="flow-root"
```

## prints {"mode":"beautify"}: code

```
a {
  display: inline flow-root;
}

```

## prints {"mode":"minify"}: code

```
a{display:inline-block}
```

## prints {"mode":"copy"}: code

```
a{display:inline flow-root}
```
