## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,13|8,12] number[13,14]integer right-parenthesis[14,15] delim[15,16] ident[16,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,25] name="--var" important name[2,7] value[8,15]
      value: Function[8,15] name="calc" name[8,12]
        value: Number[13,14] value=1 integer value[13,14]
```

## prints {"mode":"beautify"}: code

```
a {
  --var: calc(1) !important;
}

```

## prints {"mode":"minify"}: code

```
a{--var:calc(1)!important}
```

## prints {"mode":"copy"}: code

```
a{--var:calc(1)!important}
```
