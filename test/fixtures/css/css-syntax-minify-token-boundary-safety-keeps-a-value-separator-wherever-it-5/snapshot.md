## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] ident[14,16] whitespace[16,17] ident[17,21] comma[21,22] ident[22,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,27] name="font-family" name[2,13] value[14,27]
      value[0]: Ident[14,16] value="My"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Ident[17,21] value="Font"
      value[3]: Comma[21,22] value=","
      value[4]: Ident[22,27] value="serif"
```

## prints {"mode":"beautify"}: code

```
a {
  font-family:
    My Font,
    serif;
}

```

## prints {"mode":"minify"}: code

```
a{font-family:My Font,serif}
```

## prints {"mode":"copy"}: code

```
a{font-family:My Font,serif}
```
