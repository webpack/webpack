## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] comma[13,14] ident[14,18] whitespace[18,19] ident[19,30] whitespace[30,31] ident[31,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[1,42]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,41] name="background" name[2,12] value[13,41]
      value[0]: Comma[13,14] value=","
      value[1]: Ident[14,18] value="none"
      value[2]: Whitespace[18,19] value=" "
      value[3]: Ident[19,30] value="padding-box"
      value[4]: Whitespace[30,31] value=" "
      value[5]: Ident[31,41] value="border-box"
```

## prints {"mode":"beautify"}: code

```
a {
  background: , none padding-box border-box;
}

```

## prints {"mode":"minify"}: code

```
a{background:,none padding-box border-box}
```

## prints {"mode":"copy"}: code

```
a{background:,none padding-box border-box}
```
