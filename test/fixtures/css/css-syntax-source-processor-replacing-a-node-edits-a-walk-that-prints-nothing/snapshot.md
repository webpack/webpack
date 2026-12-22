## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] hash[8,12|9,12]# right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[1,13]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,12] name="color" name[2,7] value[8,12]
      value: Hash[8,12] value="f00" id name[9,12]
```

## prints {"mode":"beautify"}: code

```
a {
  color: #f00;
}

```

## prints {"mode":"minify"}: code

```
a{color:red}
```

## prints {"mode":"copy"}: code

```
a{color:#f00}
```

## prints {"visit":{"types":["Hash","Declaration"],"fields":["source"],"at":[{"type":"Hash","do":"replace","with":"blue"}]}}: visits

```
Declaration[2,12] source="color:#f00"
Hash[8,12] source="#f00" !replace
/Declaration
```
