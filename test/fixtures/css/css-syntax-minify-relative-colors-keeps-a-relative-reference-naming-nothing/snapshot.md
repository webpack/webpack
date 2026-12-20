## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] ident[12,16] whitespace[16,17] ident[17,20] right-parenthesis[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="color" name[2,7] value[8,21]
      value: Function[8,21] name="rgb" name[8,11]
        value[0]: Ident[12,16] value="from"
        value[1]: Whitespace[16,17] value=" "
        value[2]: Ident[17,20] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(from red);
}

```

## prints {"mode":"minify"}: code

```
a{color:rgb(from red)}
```

## prints {"mode":"copy"}: code

```
a{color:rgb(from red)}
```
