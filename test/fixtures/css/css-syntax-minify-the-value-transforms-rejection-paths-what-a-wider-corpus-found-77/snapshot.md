## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] number[14,26]number right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="line-height" name[2,13] value[14,26]
      value: Number[14,26] value=1.4210526316 value[14,26]
```

## prints {"mode":"beautify"}: code

```
a {
  line-height: 1.4210526316;
}

```

## prints {"mode":"minify"}: code

```
a{line-height:1.421052632}
```

## prints {"mode":"copy"}: code

```
a{line-height:1.4210526316}
```
