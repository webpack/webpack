## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] number[4,5]integer whitespace[5,6] string[6,14|7,13] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[1,15]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,14] name="p" name[2,3] value[4,14]
      value[0]: Number[4,5] value=1 integer value[4,5]
      value[1]: Whitespace[5,6] value=" "
      value[2]: String[6,14] value="string" value[7,13]
```

## prints {"mode":"beautify"}: code

```
a {
  p: 1 "string";
}

```

## prints {"mode":"minify"}: code

```
a{p:1"string"}
```

## prints {"mode":"copy"}: code

```
a{p:1 'string'}
```
