## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,29] colon[29,30] function[30,35|30,34] number[35,36]integer comma[36,37] number[37,38]integer comma[38,39] number[39,40]integer comma[40,41] number[41,42]integer right-parenthesis[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[1,44]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,43] name="-webkit-tap-highlight-color" name[2,29] value[30,43]
      value: Function[30,43] name="rgba" name[30,34]
        value[0]: Number[35,36] value=0 integer value[35,36]
        value[1]: Comma[36,37] value=","
        value[2]: Number[37,38] value=0 integer value[37,38]
        value[3]: Comma[38,39] value=","
        value[4]: Number[39,40] value=0 integer value[39,40]
        value[5]: Comma[40,41] value=","
        value[6]: Number[41,42] value=0 integer value[41,42]
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-tap-highlight-color:rgba(0,0,0,0)}
```

## prints {"mode":"copy"}: code

```
a{-webkit-tap-highlight-color:rgba(0,0,0,0)}
```
