## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,6] delim[6,7] string[7,15|8,14] right-square-bracket[15,16] left-curly-bracket[16,17] ident[17,22] colon[22,23] ident[23,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[16,27]
    prelude: SimpleBlock[0,16] value="["
      value[0]: Ident[1,6] value="title"
      value[1]: Delim[6,7] value="="
      value[2]: String[7,15] value="a:-\\b" value[8,14]
    declarations: Declaration[17,26] name="color" name[17,22] value[23,26]
      value: Ident[23,26] value="red"
```

## prints {"mode":"beautify"}: code

```
[title="a:-\\b"] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[title="a:-\\b"]{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120","firefox 120","safari 17"]}}: code

```
[title="a:-\\b"]{color:red}
```

## prints {"mode":"copy"}: code

```
[title="a:-\\b"]{color:red}
```
