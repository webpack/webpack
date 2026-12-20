## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] dimension[8,15|8,13|13,15]number semicolon[15,16] ident[16,35] colon[35,36] dimension[36,43|36,41|41,43]number right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[1,44]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,15] name="width" name[2,7] value[8,15]
      value: Dimension[8,15] name="px" value=null name[13,15] value[8,13]
    declarations[1]: Declaration[16,43] name="transition-duration" name[16,35] value[36,43]
      value: Dimension[36,43] name="ms" value=null name[41,43] value[36,41]
```

## prints {"mode":"beautify"}: code

```
a {
  width: 1e999px;
  transition-duration: 1e999ms;
}

```

## prints {"mode":"minify"}: code

```
a{width:1e999px;transition-duration:1e999ms}
```

## prints {"mode":"minify","convertLengthUnits":true}: code

```
a{width:1e999px;transition-duration:1e999ms}
```

## prints {"mode":"copy"}: code

```
a{width:1e999px;transition-duration:1e999ms}
```
