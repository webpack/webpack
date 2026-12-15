## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,13|8,12] whitespace[13,14] right-parenthesis[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,15] name="width" name[2,7] value[8,15]
      value: Function[8,15] name="calc" name[8,12]
        value: Whitespace[13,14] value=" "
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
a{width:calc( )}
```
