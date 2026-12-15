## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,2] delim[2,3] string[3,14|4,13] right-square-bracket[14,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[15,26]
    prelude: SimpleBlock[0,15] value="["
      value[0]: Ident[1,2] value="x"
      value[1]: Delim[2,3] value="="
      value[2]: String[3,14] value="a\u000bb" value[4,13]
    declarations: Declaration[16,25] name="color" name[16,21] value[22,25]
      value: Ident[22,25] value="red"
```

## prints {"mode":"beautify"}: code

```
"[x=\"\\000061\u000bb\"] {\n  color: red;\n}\n"
```

## prints {"mode":"minify"}: code

```
"[x=\"\\000061\u000bb\"]{color:red}"
```

## prints {"mode":"copy"}: code

```
"[x=\"\\000061\u000bb\"]{color:red}"
```
