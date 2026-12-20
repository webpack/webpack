## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,24] whitespace[24,25] ident[25,35] whitespace[35,36] ident[36,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[1,41]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,40] name="background" name[2,12] value[13,40]
      value[0]: Ident[13,24] value="padding-box"
      value[1]: Whitespace[24,25] value=" "
      value[2]: Ident[25,35] value="border-box"
      value[3]: Whitespace[35,36] value=" "
      value[4]: Ident[36,40] value="none"
```

## prints {"mode":"beautify"}: code

```
a {
  background: padding-box border-box none;
}

```

## prints {"mode":"minify"}: code

```
a{background:none}
```

## prints {"mode":"copy"}: code

```
a{background:padding-box border-box none}
```
