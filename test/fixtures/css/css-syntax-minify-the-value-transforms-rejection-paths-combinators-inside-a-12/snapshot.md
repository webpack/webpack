## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,21|13,20] hash[21,23|22,23]# right-parenthesis[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="background" name[2,12] value[13,24]
      value: Function[13,24] name="element" name[13,20]
        value: Hash[21,23] value="a" id name[22,23]
```

## prints {"mode":"beautify"}: code

```
a {
  background: element(#a);
}

```

## prints {"mode":"minify"}: code

```
a{background:element(#a)}
```

## prints {"mode":"copy"}: code

```
a{background:element(#a)}
```
