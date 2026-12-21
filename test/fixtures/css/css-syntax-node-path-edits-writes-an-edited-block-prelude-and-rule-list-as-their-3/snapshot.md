## tokenizes: tokens

```
at-keyword[0,6|1,6] left-parenthesis[6,7] ident[7,8] colon[8,9] hash[9,13|10,13]# right-parenthesis[13,14] left-curly-bracket[14,15] ident[15,16] left-curly-bracket[16,17] ident[17,18] colon[18,19] ident[19,20] right-curly-bracket[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: AtRule[0,22] name="media" name[1,6] block[14,22]
    prelude: SimpleBlock[6,14] value="("
      value[0]: Ident[7,8] value="x"
      value[1]: Colon[8,9] value=":"
      value[2]: Hash[9,13] value="f00" id name[10,13]
    rules: QualifiedRule[15,21] block[16,21]
      prelude: Ident[15,16] value="a"
      declarations: Declaration[17,20] name="b" name[17,18] value[19,20]
        value: Ident[19,20] value="c"
```

## prints {"mode":"beautify"}: code

```
@media (x:#f00) {
  a {
    b: c;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (x:#f00){a{b:c}}
```

## prints {"mode":"copy"}: code

```
@media(x:#f00){a{b:c}}
```

## prints {"mode":"minify","visit":{"types":["Hash"],"exit":false,"at":[{"type":"Hash","do":"replace","with":"blue"}]}}: code

```
@media (x:blue){a{b:c}}
```

## prints {"mode":"minify","visit":{"types":["Hash"],"exit":false,"at":[{"type":"Hash","do":"replace","with":"blue"}]}}: visits

```
Hash[9,13] !replace
```
