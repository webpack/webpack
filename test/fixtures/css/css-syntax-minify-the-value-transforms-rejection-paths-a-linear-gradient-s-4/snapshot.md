## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,29|13,28] dimension[29,34|29,31|31,34]integer comma[34,35] hash[35,39|36,39]# comma[39,40] hash[40,44|41,44] right-parenthesis[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[1,46]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,45] name="background" name[2,12] value[13,45]
      value: Function[13,45] name="linear-gradient" name[13,28]
        value[0]: Dimension[29,34] name="deg" value=90 integer name[31,34] value[29,31]
        value[1]: Comma[34,35] value=","
        value[2]: Hash[35,39] value="fff" id name[36,39]
        value[3]: Comma[39,40] value=","
        value[4]: Hash[40,44] value="000" name[41,44]
```

## prints {"mode":"beautify"}: code

```
a {
  background: linear-gradient(90deg, #fff, #000);
}

```

## prints {"mode":"minify"}: code

```
a{background:linear-gradient(90deg,#fff,#000)}
```

## prints {"mode":"copy"}: code

```
a{background:linear-gradient(90deg,#fff,#000)}
```
