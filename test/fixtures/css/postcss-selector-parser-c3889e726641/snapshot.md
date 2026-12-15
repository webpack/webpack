## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,2] delim[2,3] string[3,10|4,9] right-square-bracket[10,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[11,22]
    prelude: SimpleBlock[0,11] value="["
      value[0]: Ident[1,2] value="x"
      value[1]: Delim[2,3] value="="
      value[2]: String[3,10] value="ab" value[4,9]
    declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
      value: Ident[18,21] value="red"
```

## prints {"mode":"beautify"}: code

```
"[x=\"\\61\rb\"] {\n  color: red;\n}\n"
```

## prints {"mode":"minify"}: code

```
"[x=\"\\61\rb\"]{color:red}"
```

## prints {"mode":"copy"}: code

```
"[x=\"\\61\rb\"]{color:red}"
```
