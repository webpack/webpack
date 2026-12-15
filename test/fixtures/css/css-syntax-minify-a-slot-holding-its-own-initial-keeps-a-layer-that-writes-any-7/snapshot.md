## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,16] whitespace[16,17] ident[17,28] whitespace[28,29] ident[29,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[1,41]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,40] name="background" name[2,12] value[13,40]
      value[0]: Ident[13,16] value="red"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Ident[17,28] value="content-box"
      value[3]: Whitespace[28,29] value=" "
      value[4]: Ident[29,40] value="padding-box"
```

## prints {"mode":"beautify"}: code

```
a {
  background: red content-box padding-box;
}

```

## prints {"mode":"minify"}: code

```
a{background:red content-box padding-box}
```

## prints {"mode":"copy"}: code

```
a{background:red content-box padding-box}
```
