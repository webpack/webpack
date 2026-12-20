## tokenizes: tokens

```
at-keyword[0,16|1,16] whitespace[16,17] left-curly-bracket[17,18] whitespace[18,19] ident[19,29] colon[29,30] whitespace[30,31] ident[31,35] semicolon[35,36] whitespace[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: AtRule[0,38] name="view-transition" name[1,16] block[17,38]
    prelude: Whitespace[16,17] value=" "
    declarations: Declaration[19,35] name="navigation" name[19,29] value[31,35]
      value: Ident[31,35] value="auto"
```

## prints {"mode":"beautify"}: code

```
@view-transition {
  navigation: auto;
}

```

## prints {"mode":"minify"}: code

```
@view-transition{navigation:auto}
```

## prints {"mode":"copy"}: code

```
@view-transition { navigation: auto; }
```
