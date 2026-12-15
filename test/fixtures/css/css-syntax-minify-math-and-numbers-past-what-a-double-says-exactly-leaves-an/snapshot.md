## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,13|8,12] left-parenthesis[13,14] right-parenthesis[14,15] right-parenthesis[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,16] name="width" name[2,7] value[8,16]
      value: Function[8,16] name="calc" name[8,12]
        value: SimpleBlock[13,15] value="("
```

## prints {"mode":"beautify"}: code

```
a {
  width: calc(());
}

```

## prints {"mode":"minify"}: code

```
a{width:calc(())}
```

## prints {"mode":"copy"}: code

```
a{width:calc(())}
```
