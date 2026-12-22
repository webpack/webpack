## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] left-square-bracket[6,7] hash[7,11|8,11]# right-square-bracket[11,12] whitespace[12,13] left-curly-bracket[13,14] hash[14,18|15,18]# right-curly-bracket[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,19] name="--b" name[2,5] value[6,19]
      value[0]: SimpleBlock[6,12] value="["
        value: Hash[7,11] value="f00" id name[8,11]
      value[1]: Whitespace[12,13] value=" "
      value[2]: SimpleBlock[13,19] value="{"
        value: Hash[14,18] value="f00" id name[15,18]
```

## prints {"mode":"beautify"}: code

```
a {
  --b: [#f00] {#f00};
}

```

## prints {"mode":"minify"}: code

```
a{--b:[#f00]{#f00}}
```

## prints {"mode":"copy"}: code

```
a{--b:[#f00] {#f00}}
```

## prints {"mode":"minify","visit":{"types":["Hash"],"exit":false,"at":[{"type":"Hash","do":"replace","with":"blue"}]}}: code

```
a{--b:[blue]{blue}}
```

## prints {"mode":"minify","visit":{"types":["Hash"],"exit":false,"at":[{"type":"Hash","do":"replace","with":"blue"}]}}: visits

```
Hash[7,11] !replace
Hash[14,18] !replace
```
