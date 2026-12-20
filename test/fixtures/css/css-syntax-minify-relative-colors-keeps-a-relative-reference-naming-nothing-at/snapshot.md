## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] ident[12,16] right-parenthesis[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="color" name[2,7] value[8,17]
      value: Function[8,17] name="rgb" name[8,11]
        value: Ident[12,16] value="from"
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(from);
}

```

## prints {"mode":"minify"}: code

```
a{color:rgb(from)}
```

## prints {"mode":"copy"}: code

```
a{color:rgb(from)}
```
