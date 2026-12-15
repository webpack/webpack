## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] number[7,8]integer whitespace[8,9] number[9,10]integer whitespace[10,11] percentage[11,13|11,12]integer right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="flex" name[2,6] value[7,13]
      value[0]: Number[7,8] value=2 integer value[7,8]
      value[1]: Whitespace[8,9] value=" "
      value[2]: Number[9,10] value=1 integer value[9,10]
      value[3]: Whitespace[10,11] value=" "
      value[4]: Percentage[11,13] value=0 integer value[11,12]
```

## prints {"mode":"beautify"}: code

```
a {
  flex: 2 1 0%;
}

```

## prints {"mode":"minify"}: code

```
a{flex:2}
```

## prints {"mode":"minify","environment":{"browsers":["android 4.3"]}}: code

```
a{-webkit-box-flex:2;flex:2}
```

## prints {"mode":"copy"}: code

```
a{flex:2 1 0%}
```
