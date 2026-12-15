## tokenizes: tokens

```
at-keyword[0,8|1,8] whitespace[8,9] string[9,16|10,15] semicolon[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] ident[25,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules[0]: AtRule[0,16] name="CHARSET" name[1,8]
    prelude[0]: Whitespace[8,9] value=" "
    prelude[1]: String[9,16] value="utf-8" value[10,15]
  rules[1]: QualifiedRule[17,29] block[18,29]
    prelude: Ident[17,18] value="a"
    declarations: Declaration[19,28] name="color" name[19,24] value[25,28]
      value: Ident[25,28] value="red"
```

## prints {"mode":"beautify"}: code

```
@CHARSET "utf-8";
a {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"foldCase":true,"removeDeadRules":false}}: code

```
@CHARSET "utf-8";a{color:red}
```

## prints {"mode":"copy"}: code

```
@CHARSET "utf-8";a{color:red}
```
