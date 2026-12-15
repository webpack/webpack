## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,2] delim[2,3] string[3,11|4,10] right-square-bracket[11,12] left-curly-bracket[12,13] ident[13,18] colon[18,19] ident[19,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[12,23]
    prelude: SimpleBlock[0,12] value="["
      value[0]: Ident[1,2] value="x"
      value[1]: Delim[2,3] value="="
      value[2]: String[3,11] value="ab" value[4,10]
    declarations: Declaration[13,22] name="color" name[13,18] value[19,22]
      value: Ident[19,22] value="red"
```

## prints {"mode":"beautify"}: code

```
"[x=\"\\61\r\nb\"] {\n  color: red;\n}\n"
```

## prints {"mode":"minify"}: code

```
"[x=\"\\61\r\nb\"]{color:red}"
```

## prints {"mode":"copy"}: code

```
"[x=\"\\61\r\nb\"]{color:red}"
```
