## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] string[6,11|7,10] whitespace[11,12] ident[12,13] right-square-bracket[13,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] ident[21,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[14,25]
    prelude: SimpleBlock[0,14] value="["
      value[0]: Ident[1,5] value="href"
      value[1]: Delim[5,6] value="="
      value[2]: String[6,11] value="foo" value[7,10]
      value[3]: Whitespace[11,12] value=" "
      value[4]: Ident[12,13] value="S"
    declarations: Declaration[15,24] name="color" name[15,20] value[21,24]
      value: Ident[21,24] value="red"
```

## prints {"mode":"beautify"}: code

```
[href="foo" S] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[href=foo S]{color:red}
```

## prints {"mode":"copy"}: code

```
[href="foo" S]{color:red}
```
