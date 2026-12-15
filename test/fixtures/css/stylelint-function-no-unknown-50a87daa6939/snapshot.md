## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] function[15,33|15,32] dimension[33,36|33,34|34,36]integer right-parenthesis[36,37] semicolon[37,38] whitespace[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[2,40]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,37] name="transform" name[4,13] value[15,37]
      value: Function[15,37] name="--custom-function" name[15,32]
        value: Dimension[33,36] name="px" value=1 integer name[34,36] value[33,34]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: --custom-function(1px);
}

```

## prints {"mode":"minify"}: code

```
a{transform:--custom-function(1px)}
```

## prints {"mode":"copy"}: code

```
a { transform: --custom-function(1px); }
```
