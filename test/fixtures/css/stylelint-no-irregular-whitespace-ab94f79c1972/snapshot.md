## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,7] delim[7,8] string[8,30|9,29] right-square-bracket[30,31] whitespace[31,32] left-curly-bracket[32,33] whitespace[33,34] ident[34,39] colon[39,40] whitespace[40,41] ident[41,45] semicolon[45,46] whitespace[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
length 450, sha256 e4dcae1f7091bb62
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[32,48]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: SimpleBlock[1,31] value="["
      value[0]: Ident[2,7] value="title"
      value[1]: Del
…
ue="irregular\u000bwhitespace" value[9,29]
    prelude[2]: Whitespace[31,32] value=" "
    declarations: Declaration[34,45] name="color" name[34,39] value[41,45]
      value: Ident[41,45] value="pink"
```

## prints {"mode":"beautify"}: code

```
"a[title=\"irregular\u000bwhitespace\"] {\n  color: pink;\n}\n"
```

## prints {"mode":"minify"}: code

```
"a[title=\"irregular\u000bwhitespace\"]{color:pink}"
```

## prints {"mode":"copy"}: code

```
"a[title=\"irregular\u000bwhitespace\"] { color: pink; }"
```
