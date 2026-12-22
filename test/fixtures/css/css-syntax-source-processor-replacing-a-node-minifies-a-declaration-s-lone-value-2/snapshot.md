## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] hash[8,15|9,15]# whitespace[15,16] ident[16,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,19] name="color" name[2,7] value[8,19]
      value[0]: Hash[8,15] value="ffffff" id name[9,15]
      value[1]: Whitespace[15,16] value=" "
      value[2]: Ident[16,19] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  color: #ffffff red;
}

```

## prints {"mode":"minify"}: code

```
a{color:#fff red}
```

## prints {"mode":"copy"}: code

```
a{color:#ffffff red}
```

## prints {"mode":"minify","visit":{"types":["Hash"],"exit":false,"at":[{"type":"Hash","do":"replace","with":"#ff0000"}]}}: code

```
a{color:red red}
```

## prints {"mode":"minify","visit":{"types":["Hash"],"exit":false,"at":[{"type":"Hash","do":"replace","with":"#ff0000"}]}}: visits

```
Hash[8,15] !replace
Hash[20,27]
```
