## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] semicolon[11,12] ident[12,17] colon[17,18] function[18,29|18,28] ident[29,39] comma[39,40] hash[40,44|41,44] right-parenthesis[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[1,46]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
    declarations[1]: Declaration[12,45] name="color" name[12,17] value[18,45]
      value: Function[18,45] name="light-dark" name[18,28]
        value[0]: Ident[29,39] value="canvastext"
        value[1]: Comma[39,40] value=","
        value[2]: Hash[40,44] value="000" name[41,44]
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  color: light-dark(canvastext, #000);
}

```

## prints {"mode":"minify"}: code

```
a{color:red;color:light-dark(canvastext,#000)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{color:red;color:light-dark(canvastext,#000)}
```

## prints {"mode":"copy"}: code

```
a{color:red;color:light-dark(canvastext,#000)}
```
