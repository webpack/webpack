## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,16|12,15] ident[16,19] right-parenthesis[19,20] function[20,30|20,29] number[30,31]integer comma[31,32] dimension[32,36|32,34|34,36]integer right-parenthesis[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[1,38]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,37] name="transform" name[2,11] value[12,37]
      value[0]: Function[12,20] name="var" name[12,15]
        value: Ident[16,19] value="--a"
      value[1]: Function[20,37] name="translate" name[20,29]
        value[0]: Number[30,31] value=0 integer value[30,31]
        value[1]: Comma[31,32] value=","
        value[2]: Dimension[32,36] name="px" value=10 integer name[34,36] value[32,34]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: var(--a) translate(0, 10px);
}

```

## prints {"mode":"minify"}: code

```
a{transform:var(--a)translate(0,10px)}
```

## prints {"mode":"copy"}: code

```
a{transform:var(--a)translate(0,10px)}
```
