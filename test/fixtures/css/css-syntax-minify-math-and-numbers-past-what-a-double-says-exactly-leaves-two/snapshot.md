## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,13|8,12] dimension[13,16|13,14|14,16]integer delim[16,17] delim[17,18] number[18,19]integer right-parenthesis[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,20] name="width" name[2,7] value[8,20]
      value: Function[8,20] name="calc" name[8,12]
        value[0]: Dimension[13,16] name="px" value=1 integer name[14,16] value[13,14]
        value[1]: Delim[16,17] value="/"
        value[2]: Delim[17,18] value="/"
        value[3]: Number[18,19] value=2 integer value[18,19]
```

## prints {"mode":"beautify"}: code

```
a {
  width: calc(1px//2);
}

```

## prints {"mode":"minify"}: code

```
a{width:calc(1px//2)}
```

## prints {"mode":"copy"}: code

```
a{width:calc(1px//2)}
```
