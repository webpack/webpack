## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] ident[7,14] whitespace[14,15] number[15,16]integer right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,16] name="flex" name[2,6] value[7,16]
      value[0]: Ident[7,14] value="content"
      value[1]: Whitespace[14,15] value=" "
      value[2]: Number[15,16] value=2 integer value[15,16]
```

## prints {"mode":"beautify"}: code

```
a {
  flex: content 2;
}

```

## prints {"mode":"minify"}: code

```
a{flex:content 2}
```

## prints {"mode":"copy"}: code

```
a{flex:content 2}
```
