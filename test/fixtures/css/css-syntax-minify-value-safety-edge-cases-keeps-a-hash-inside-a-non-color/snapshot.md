## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,26|13,25] hash[26,30|27,30]# right-parenthesis[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[1,32]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,31] name="background" name[2,12] value[13,31]
      value: Function[13,31] name="-moz-element" name[13,25]
        value: Hash[26,30] value="Abc" id name[27,30]
```

## prints {"mode":"beautify"}: code

```
a {
  background: -moz-element(#Abc);
}

```

## prints {"mode":"minify"}: code

```
a{background:-moz-element(#Abc)}
```

## prints {"mode":"copy"}: code

```
a{background:-moz-element(#Abc)}
```
