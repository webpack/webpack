## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] hash[8,12|9,12]# semicolon[12,13] ident[13,16] colon[16,17] number[17,18]integer right-curly-bracket[18,19] ident[19,20] left-curly-bracket[20,21] ident[21,22] colon[22,23] hash[23,27|24,27]# right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules[0]: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,12] name="color" name[2,7] value[8,12]
      value: Hash[8,12] value="f00" id name[9,12]
    declarations[1]: Declaration[13,18] name="top" name[13,16] value[17,18]
      value: Number[17,18] value=0 integer value[17,18]
  rules[1]: QualifiedRule[19,28] block[20,28]
    prelude: Ident[19,20] value="b"
    declarations: Declaration[21,27] name="x" name[21,22] value[23,27]
      value: Hash[23,27] value="f00" id name[24,27]
```

## prints {"mode":"beautify"}: code

```
a {
  color: #f00;
  top: 0;
}
b {
  x: #f00;
}

```

## prints {"mode":"minify"}: code

```
a{color:red;top:0}b{x:red}
```

## prints {"mode":"minify","visit":{"types":["Hash","Declaration"],"fields":["name"],"exit":false,"at":[{"type":"Hash","do":"replace","with":"blue"},{"type":"Declaration","name":"color","do":"replace","with":"fill:red"}]}}: code

```
a{fill:red;top:0}b{x:blue}
```

## prints {"mode":"minify","visit":{"types":["Hash","Declaration"],"fields":["name"],"exit":false,"at":[{"type":"Hash","do":"replace","with":"blue"},{"type":"Declaration","name":"color","do":"replace","with":"fill:red"}]}}: visits

```
Declaration[2,12] name="color" !replace
Hash[8,12] name="" !replace
Declaration[28,36] name="fill"
Declaration[13,18] name="top"
Declaration[21,27] name="x"
Hash[23,27] name="" !replace
```

## prints {"mode":"copy"}: code

```
a{color:#f00;top:0}b{x:#f00}
```

## prints {"mode":"minify","visit":{"types":["Declaration","Hash"],"exit":false,"at":[{"type":"Declaration","name":"color","do":"replace","with":"fill:red"},{"type":"Hash","do":"replace","with":"blue"}]}}: code

```
a{fill:red;top:0}b{x:blue}
```

## prints {"mode":"minify","visit":{"types":["Declaration","Hash"],"exit":false,"at":[{"type":"Declaration","name":"color","do":"replace","with":"fill:red"},{"type":"Hash","do":"replace","with":"blue"}]}}: visits

```
Declaration[2,12] !replace
Hash[8,12] !replace
Declaration[28,36]
Declaration[13,18]
Declaration[21,27]
Hash[23,27] !replace
```
