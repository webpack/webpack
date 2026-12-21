## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,10] colon[10,11] whitespace[11,12] ident[12,15] semicolon[15,16] whitespace[16,17] right-curly-bracket[17,18] whitespace[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,18] block[2,18]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[5,15] name="color" name[5,10] value[12,15]
      value: Ident[12,15] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a{color:red}
```

## prints {"mode":"copy"}: code

```
a {
	color: red;
}

```

## prints {"print":"cssMinify","minimizer":{"asset":"a.css"}}: code

```
a{color:red}
── map
{"version":3,"file":"a.css","sources":["a.css"],"sourcesContent":["a {\n\tcolor: red;\n}\n"],"names":[],"mappings":"AAAA"}
```
