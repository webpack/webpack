## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] left-curly-bracket[8,9] ident[9,10] left-curly-bracket[10,11] ident[11,12] colon[12,13] ident[13,14] right-curly-bracket[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: AtRule[0,16] name="atrule" name[1,7] block[8,16]
    prelude: Whitespace[7,8] value=" "
    rules: QualifiedRule[9,15] block[10,15]
      prelude: Ident[9,10] value="s"
      declarations: Declaration[11,14] name="p" name[11,12] value[13,14]
        value: Ident[13,14] value="v"
```

## prints {"mode":"beautify"}: code

```
@atrule {
  s {
    p: v;
  }
}

```

## prints {"mode":"minify"}: code

```
@atrule{s{p:v}}
```

## prints {"mode":"copy"}: code

```
@atrule {s{p:v}}
```
