## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] delim[3,4] ident[4,5] whitespace[5,6] url[6,16|10,15] left-curly-bracket[16,17] ident[17,22] colon[22,23] ident[23,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[16,27]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,3] value=" "
    prelude[3]: Delim[3,4] value="."
    prelude[4]: Ident[4,5] value="b"
    prelude[5]: Whitespace[5,6] value=" "
    prelude[6]: Url[6,16] value="p.png" value[10,15]
    declarations: Declaration[17,26] name="color" name[17,22] value[23,26]
      value: Ident[23,26] value="red"
```

## prints {"mode":"beautify"}: code

```
.a .b url(p.png) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a .b url(p.png){color:red}
```

## prints {"skip":{"selectorPrelude":true},"visit":{"types":["QualifiedRule","Declaration","Url"],"fields":["name","value"],"exit":false}}: visits

```
QualifiedRule[0,27] name="" value=""
Declaration[17,26] name="color" value=""
```

## prints {"mode":"copy"}: code

```
.a .b url(p.png){color:red}
```
