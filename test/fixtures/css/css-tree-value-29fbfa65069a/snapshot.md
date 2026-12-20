## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,12|4,11] hash[12,16|13,16]# right-parenthesis[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="p" name[2,3] value[4,17]
      value: Function[4,17] name="ElemenT" name[4,11]
        value: Hash[12,16] value="foo" id name[13,16]
```

## prints {"mode":"beautify"}: code

```
a {
  p: element(#foo);
}

```

## prints {"mode":"minify"}: code

```
a{p:element(#foo)}
```

## prints {"mode":"copy"}: code

```
a{p:ElemenT(#foo)}
```
