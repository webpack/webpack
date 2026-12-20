## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] ident[10,14] whitespace[14,15] ident[15,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,20] name="display" name[2,9] value[10,20]
      value[0]: Ident[10,14] value="flow"
      value[1]: Whitespace[14,15] value=" "
      value[2]: Ident[15,20] value="block"
```

## prints {"mode":"beautify"}: code

```
a {
  display: flow block;
}

```

## prints {"mode":"minify"}: code

```
a{display:block}
```

## prints {"mode":"copy"}: code

```
a{display:flow block}
```
