## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,2] delim[2,3] delim[3,4] ident[4,5] right-square-bracket[5,6] left-curly-bracket[6,7] ident[7,12] colon[12,13] ident[13,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[6,17]
    prelude: SimpleBlock[0,6] value="["
      value[0]: Ident[1,2] value="a"
      value[1]: Delim[2,3] value="^"
      value[2]: Delim[3,4] value="="
      value[3]: Ident[4,5] value="b"
    declarations: Declaration[7,16] name="color" name[7,12] value[13,16]
      value: Ident[13,16] value="red"
```

## prints {"mode":"beautify"}: code

```
[a^="b"] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[a^=b]{color:red}
```

## prints {"mode":"copy"}: code

```
[a^=b]{color:red}
```
