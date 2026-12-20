## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] ident[10,27] whitespace[27,28] string[28,35|29,34] semicolon[35,36] whitespace[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[2,38]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,35] name="font" name[4,8] value[10,35]
      value[0]: Ident[10,27] value="-webkit-xxx-large"
      value[1]: Whitespace[27,28] value=" "
      value[2]: String[28,35] value="Arial" value[29,34]
```

## prints {"mode":"beautify"}: code

```
a {
  font: -webkit-xxx-large "Arial";
}

```

## prints {"mode":"minify"}: code

```
a{font:-webkit-xxx-large"Arial"}
```

## prints {"mode":"copy"}: code

```
a { font: -webkit-xxx-large "Arial"; }
```
