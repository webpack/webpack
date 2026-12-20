## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] function[10,14|10,13] number[14,15]integer right-parenthesis[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,16] name="opacity" name[2,9] value[10,16]
      value: Function[10,16] name="log" name[10,13]
        value: Number[14,15] value=1 integer value[14,15]
```

## prints {"mode":"beautify"}: code

```
a {
  opacity: log(1);
}

```

## prints {"mode":"minify"}: code

```
a{opacity:0}
```

## prints {"mode":"copy"}: code

```
a{opacity:log(1)}
```
