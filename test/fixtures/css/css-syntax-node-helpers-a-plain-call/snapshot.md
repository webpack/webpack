## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] ident[8,11] right-parenthesis[11,12] right-curly-bracket[12,13] whitespace[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,13] block[1,13]
    prelude: Ident[0,1] value="b"
    declarations: Declaration[2,12] name="a" name[2,3] value[4,12]
      value: Function[4,12] name="val" name[4,7]
        value: Ident[8,11] value="--x"
```

## prints {"mode":"beautify"}: code

```
b {
  a: val(--x);
}

```

## prints {"mode":"minify"}: code

```
b{a:val(--x)}
```

## prints {"mode":"copy"}: code

```
b{a:val(--x)}

```
