## tokenizes: tokens

```
at-keyword[0,5|1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] ident[8,13] colon[13,14] whitespace[14,15] ident[15,18] semicolon[18,19] whitespace[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: AtRule[0,21] name="page" name[1,5] block[6,21]
    prelude: Whitespace[5,6] value=" "
    declarations: Declaration[8,18] name="color" name[8,13] value[15,18]
      value: Ident[15,18] value="red"
```

## prints {"mode":"beautify"}: code

```
@page {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
@page{color:red}
```

## prints {"mode":"copy"}: code

```
@page { color: red; }
```
