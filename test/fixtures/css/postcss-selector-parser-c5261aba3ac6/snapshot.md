## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,2] delim[2,3] string[3,15|4,14] right-square-bracket[15,16] left-curly-bracket[16,17] ident[17,22] colon[22,23] ident[23,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[16,27]
    prelude: SimpleBlock[0,16] value="["
      value[0]: Ident[1,2] value="x"
      value[1]: Delim[2,3] value="="
      value[2]: String[3,15] value="ab" value[4,14]
    declarations: Declaration[17,26] name="color" name[17,22] value[23,26]
      value: Ident[23,26] value="red"
```

## prints {"mode":"beautify"}: code

```
"[x=\"\\000061\r\nb\"] {\n  color: red;\n}\n"
```

## prints {"mode":"minify"}: code

```
"[x=\"\\000061\r\nb\"]{color:red}"
```

## prints {"mode":"copy"}: code

```
"[x=\"\\000061\r\nb\"]{color:red}"
```
