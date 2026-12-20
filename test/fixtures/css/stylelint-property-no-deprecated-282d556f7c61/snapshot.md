## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,12] colon[12,13] whitespace[13,14] ident[14,20] semicolon[20,21] whitespace[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[2,23]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,20] name="ime-mode" name[4,12] value[14,20]
      value: Ident[14,20] value="active"
```

## prints {"mode":"beautify"}: code

```
a {
  ime-mode: active;
}

```

## prints {"mode":"minify"}: code

```
a{ime-mode:active}
```

## prints {"mode":"copy"}: code

```
a { ime-mode: active; }
```
