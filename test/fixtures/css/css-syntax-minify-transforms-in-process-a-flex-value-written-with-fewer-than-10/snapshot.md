## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] function[7,11|7,10] ident[11,14] right-parenthesis[14,15] number[15,16]integer right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,16] name="flex" name[2,6] value[7,16]
      value[0]: Function[7,15] name="var" name[7,10]
        value: Ident[11,14] value="--a"
      value[1]: Number[15,16] value=1 integer value[15,16]
```

## prints {"mode":"beautify"}: code

```
a {
  flex: var(--a)1;
}

```

## prints {"mode":"minify"}: code

```
a{flex:var(--a)1}
```

## prints {"mode":"copy"}: code

```
a{flex:var(--a)1}
```
