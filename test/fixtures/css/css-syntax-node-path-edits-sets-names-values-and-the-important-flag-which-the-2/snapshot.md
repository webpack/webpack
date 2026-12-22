## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] whitespace[6,7] ident[7,8] whitespace[8,10] hash[10,14|11,14]# semicolon[14,15] ident[15,16] colon[16,17] ident[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,14] name="--x" name[2,5] value[7,14]
      value[0]: Ident[7,8] value="a"
      value[1]: Whitespace[8,10] value="  "
      value[2]: Hash[10,14] value="f00" id name[11,14]
    declarations[1]: Declaration[15,18] name="b" name[15,16] value[17,18]
      value: Ident[17,18] value="c"
```

## prints {"mode":"beautify"}: code

```
a {
  --x: a  #f00;
  b: c;
}

```

## prints {"mode":"minify"}: code

```
a{--x:a #f00;b:c}
```

## prints {"mode":"copy"}: code

```
a{--x: a  #f00;b:c}
```

## prints {"mode":"minify","visit":{"types":["Hash"],"exit":false,"at":[{"type":"Hash","do":"replace","with":"3 4"}]}}: code

```
a{--x:a 3 4;b:c}
```

## prints {"mode":"minify","visit":{"types":["Hash"],"exit":false,"at":[{"type":"Hash","do":"replace","with":"3 4"}]}}: visits

```
Hash[10,14] !replace
```
