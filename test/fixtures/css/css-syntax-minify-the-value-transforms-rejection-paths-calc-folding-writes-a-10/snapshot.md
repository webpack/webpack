## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,24|12,23] function[24,29|24,28] dimension[29,33|29,31|31,33]integer delim[33,34] number[34,35]integer right-parenthesis[35,36] right-parenthesis[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[1,38]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,37] name="transform" name[2,11] value[12,37]
      value: Function[12,37] name="perspective" name[12,23]
        value: Function[24,36] name="calc" name[24,28]
          value[0]: Dimension[29,33] name="px" value=-1 integer name[31,33] value[29,31]
          value[1]: Delim[33,34] value="/"
          value[2]: Number[34,35] value=3 integer value[34,35]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: perspective(calc(-1px/3));
}

```

## prints {"mode":"minify"}: code

```
a{transform:perspective(calc(-1px/3))}
```

## prints {"mode":"copy"}: code

```
a{transform:perspective(calc(-1px/3))}
```
