## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] whitespace[6,7] ident[7,8] whitespace[8,9] comment[9,17|11,15|9,11]/* whitespace[17,18] ident[18,19] semicolon[19,20] ident[20,21] colon[21,22] hash[22,26|23,26]# right-curly-bracket[26,27] ident[27,28] left-curly-bracket[28,29] ident[29,30] colon[30,31] ident[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules[0]: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,19] name="--x" name[2,5] value[7,19]
      value[0]: Ident[7,8] value="a"
      value[1]: Whitespace[8,9] value=" "
      value[2]: Whitespace[17,18] value=" "
      value[3]: Ident[18,19] value="b"
    declarations[1]: Declaration[20,26] name="y" name[20,21] value[22,26]
      value: Hash[22,26] value="f00" id name[23,26]
  rules[1]: QualifiedRule[27,33] block[28,33]
    prelude: Ident[27,28] value="b"
    declarations: Declaration[29,32] name="c" name[29,30] value[31,32]
      value: Ident[31,32] value="d"
```

## prints {"mode":"beautify"}: code

```
a {
  --x: a /*! k */ b;
  y: #f00;
}
b {
  c: d;
}

```

## prints {"mode":"minify"}: code

```
a{--x:a /*! k */ b;y:red}b{c:d}
```

## prints {"mode":"copy"}: code

```
a{--x: a /*! k */ b;y:#f00}b{c:d}
```

## prints {"mode":"minify","visit":{"types":["Hash"],"exit":false,"at":[{"type":"Hash","do":"replace","with":"blue"}]}}: code

```
a{--x:a /*! k */ b;y:blue}b{c:d}
```

## prints {"mode":"minify","visit":{"types":["Hash"],"exit":false,"at":[{"type":"Hash","do":"replace","with":"blue"}]}}: visits

```
Hash[22,26] !replace
```
