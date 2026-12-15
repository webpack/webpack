## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,16|11,15] right-parenthesis[16,17] semicolon[17,18] whitespace[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[2,20]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,17] name="width" name[4,9] value[11,17]
      value: Function[11,17] name="calc" name[11,15]
```

## prints {"mode":"beautify"}: code

```
a {
  width: calc();
}

```

## prints {"mode":"minify"}: code

```
a{width:calc()}
```

## prints {"mode":"copy"}: code

```
a { width: calc(); }
```
