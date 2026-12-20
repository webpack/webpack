## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,32|13,31] hash[32,39|33,39]# comma[39,40] ident[40,44] right-parenthesis[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[1,46]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,45] name="background" name[2,12] value[13,45]
      value: Function[13,45] name="linear-gradient" name[13,31]
        value[0]: Hash[32,39] value="ff0000" id name[33,39]
        value[1]: Comma[39,40] value=","
        value[2]: Ident[40,44] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  background: \6c inear-gradient(#ff0000, blue);
}

```

## prints {"mode":"minify"}: code

```
a{background:linear-gradient(red,blue)}
```

## prints {"mode":"copy"}: code

```
a{background:\6c inear-gradient(#ff0000,blue)}
```
