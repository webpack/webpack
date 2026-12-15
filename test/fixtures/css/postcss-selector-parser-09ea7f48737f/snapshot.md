## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,16] delim[16,17] string[17,34|18,33] right-square-bracket[34,35] left-curly-bracket[35,36] ident[36,41] colon[41,42] ident[42,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[35,46]
    prelude: SimpleBlock[0,35] value="["
      value[0]: Ident[1,16] value="data-weird-attr"
      value[1]: Delim[16,17] value="="
      value[2]: String[17,34] value="Something=weird" value[18,33]
    declarations: Declaration[36,45] name="color" name[36,41] value[42,45]
      value: Ident[42,45] value="red"
```

## prints {"mode":"beautify"}: code

```
[data-weird-attr="Something=weird"] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[data-weird-attr="Something=weird"]{color:red}
```

## prints {"mode":"copy"}: code

```
[data-weird-attr="Something=weird"]{color:red}
```
