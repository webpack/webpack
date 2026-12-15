## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] whitespace[3,4] left-square-bracket[4,5] ident[5,10] delim[10,11] string[11,14|12,13] right-square-bracket[14,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,25] right-curly-bracket[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    rules: QualifiedRule[2,26] block[15,26]
      prelude[0]: Delim[2,3] value="&"
      prelude[1]: Whitespace[3,4] value=" "
      prelude[2]: SimpleBlock[4,15] value="["
        value[0]: Ident[5,10] value="title"
        value[1]: Delim[10,11] value="="
        value[2]: String[11,14] value="&" value[12,13]
      declarations: Declaration[16,25] name="color" name[16,21] value[22,25]
        value: Ident[22,25] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  & [title="&"] {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
a{& [title="&"]{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a [title="&"]{color:red}
```

## prints {"mode":"copy"}: code

```
a{& [title="&"]{color:red}}
```
