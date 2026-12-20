## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,17|4,16] hash[17,21|18,21]# right-parenthesis[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="p" name[2,3] value[4,22]
      value: Function[4,22] name="-moz-element" name[4,16]
        value: Hash[17,21] value="foo" id name[18,21]
```

## prints {"mode":"beautify"}: code

```
a {
  p: -moz-element(#foo);
}

```

## prints {"mode":"minify"}: code

```
a{p:-moz-element(#foo)}
```

## prints {"mode":"copy"}: code

```
a{p:-moz-element(#foo)}
```
