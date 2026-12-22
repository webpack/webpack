## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] left-curly-bracket[13,14] ident[14,15] left-curly-bracket[15,16] ident[16,17] colon[17,18] hash[18,22|19,22]# right-curly-bracket[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: AtRule[0,24] name="media" name[1,6] block[13,24]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    rules: QualifiedRule[14,23] block[15,23]
      prelude: Ident[14,15] value="a"
      declarations: Declaration[16,22] name="b" name[16,17] value[18,22]
        value: Hash[18,22] value="f00" id name[19,22]
```

## prints {"mode":"beautify"}: code

```
@media screen {
  a {
    b: #f00;
  }
}

```

## prints {"mode":"minify"}: code

```
@media screen{a{b:red}}
```

## prints {"mode":"copy"}: code

```
@media screen{a{b:#f00}}
```

## prints {"mode":"minify","visit":{"types":["AtRule","Hash"],"exit":false,"at":[{"type":"AtRule","do":"setName","args":["supports"]},{"type":"Hash","do":"replace","with":"blue"}]}}: code

```
@supports screen{a{b:blue}}
```

## prints {"mode":"minify","visit":{"types":["AtRule","Hash"],"exit":false,"at":[{"type":"AtRule","do":"setName","args":["supports"]},{"type":"Hash","do":"replace","with":"blue"}]}}: visits

```
AtRule[0,24] !setName
Hash[45,49] !replace
```
