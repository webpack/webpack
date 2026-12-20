## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,13] ident[13,20] colon[20,21] whitespace[21,22] string[22,25|23,24] semicolon[25,26] whitespace[26,27] right-curly-bracket[27,28] whitespace[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,28] block[10,28]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,9] value="before"
    prelude[4]: Whitespace[9,10] value=" "
    declarations: Declaration[13,25] name="content" name[13,20] value[22,25]
      value: String[22,25] value="é" value[23,24]
```

## prints {"mode":"beautify"}: code

```
a::before {
  content: "é";
}

```

## prints {"mode":"minify"}: code

```
a:before{content:"é"}
```

## prints {"print":"cssMinify","minimizer":{"asset":"a.css","buffer":true}}: code

```
@charset "UTF-8";a:before{content:"é"}
── map
{"version":3,"file":"a.css","sources":["a.css"],"sourcesContent":["a::before {\n\tcontent: \"é\";\n}\n"],"names":[],"mappings":"iBAAA"}
```

## prints {"mode":"copy"}: code

```
a::before {
	content: "é";
}

```
