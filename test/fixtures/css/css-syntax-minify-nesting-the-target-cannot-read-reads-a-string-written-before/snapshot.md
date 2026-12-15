## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] left-square-bracket[2,3] ident[3,8] delim[8,9] string[9,14|10,13] right-square-bracket[14,15] whitespace[15,16] delim[16,17] left-curly-bracket[17,18] ident[18,23] colon[23,24] ident[24,27] right-curly-bracket[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    rules: QualifiedRule[2,28] block[17,28]
      prelude[0]: SimpleBlock[2,15] value="["
        value[0]: Ident[3,8] value="title"
        value[1]: Delim[8,9] value="="
        value[2]: String[9,14] value="x y" value[10,13]
      prelude[1]: Whitespace[15,16] value=" "
      prelude[2]: Delim[16,17] value="&"
      declarations: Declaration[18,27] name="color" name[18,23] value[24,27]
        value: Ident[24,27] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  [title="x y"] & {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
a{[title="x y"] &{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
[title="x y"] a{color:red}
```

## prints {"mode":"copy"}: code

```
a{[title="x y"] &{color:red}}
```
