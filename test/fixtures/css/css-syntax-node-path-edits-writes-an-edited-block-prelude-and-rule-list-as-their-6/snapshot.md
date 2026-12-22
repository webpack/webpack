## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] right-curly-bracket[5,6] at-keyword[6,12|7,12] whitespace[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,16] left-curly-bracket[16,17] ident[17,18] colon[18,19] hash[19,23|20,23]# end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules[0]: QualifiedRule[0,6] block[1,6]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,5] name="b" name[2,3] value[4,5]
      value: Ident[4,5] value="c"
  rules[1]: AtRule[6,23] name="media" name[7,12] block[14,23]
    prelude[0]: Whitespace[12,13] value=" "
    prelude[1]: Ident[13,14] value="x"
    rules: QualifiedRule[15,23] block[16,23]
      prelude: Ident[15,16] value="d"
      declarations: Declaration[17,23] name="e" name[17,18] value[19,23]
        value: Hash[19,23] value="f00" id name[20,23]
```

## prints {"mode":"beautify"}: code

```
a {
  b: c;
}
@media x {
  d {
    e: #f00;
  }
}

```

## prints {"mode":"minify"}: code

```
a{b:c}@media x{d{e:red}}
```

## prints {"mode":"copy"}: code

```
a{b:c}@media x{d{e:#f00
```

## prints {"mode":"minify","visit":{"types":["Hash"],"exit":false,"at":[{"type":"Hash","do":"replace","with":"blue"}]}}: code

```
a{b:c}@media x{d{e:blue}}
```

## prints {"mode":"minify","visit":{"types":["Hash"],"exit":false,"at":[{"type":"Hash","do":"replace","with":"blue"}]}}: visits

```
Hash[19,23] !replace
```
