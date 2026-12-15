## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] function[9,14|9,13] number[14,15]integer right-parenthesis[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,16] name="filter" name[2,8] value[9,16]
      value: Function[9,16] name="blur" name[9,13]
        value: Number[14,15] value=0 integer value[14,15]
```

## prints {"mode":"beautify"}: code

```
a {
  filter: blur(0);
}

```

## prints {"mode":"minify"}: code

```
a{filter:blur()}
```

## prints {"mode":"copy"}: code

```
a{filter:blur(0)}
```
