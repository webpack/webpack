## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] function[9,14|9,13] percentage[14,16|14,15]integer right-parenthesis[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="filter" name[2,8] value[9,17]
      value: Function[9,17] name="blur" name[9,13]
        value: Percentage[14,16] value=0 integer value[14,15]
```

## prints {"mode":"beautify"}: code

```
a {
  filter: blur(0%);
}

```

## prints {"mode":"minify"}: code

```
a{filter:blur(0%)}
```

## prints {"mode":"copy"}: code

```
a{filter:blur(0%)}
```
