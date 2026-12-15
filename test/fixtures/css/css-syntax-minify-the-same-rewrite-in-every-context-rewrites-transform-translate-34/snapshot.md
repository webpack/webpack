## tokenizes: tokens

```
at-keyword[0,15|1,15] left-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,28] colon[28,29] function[29,39|29,38] dimension[39,43|39,40|40,43]integer right-parenthesis[43,44] right-curly-bracket[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: AtRule[0,46] name="starting-style" name[1,15] block[15,46]
    rules: QualifiedRule[16,45] block[18,45]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,18] value="a"
      declarations: Declaration[19,44] name="transform" name[19,28] value[29,44]
        value: Function[29,44] name="translate" name[29,38]
          value: Dimension[39,43] name="rem" value=1 integer name[40,43] value[39,40]
```

## prints {"mode":"beautify"}: code

```
@starting-style {
  .a {
    transform: translate(1rem);
  }
}

```

## prints {"mode":"minify"}: code

```
@starting-style{.a{transform:translate(1rem)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@starting-style{.a{transform:translate(1rem)}}
```

## prints {"mode":"copy"}: code

```
@starting-style{.a{transform:translate(1rem)}}
```
