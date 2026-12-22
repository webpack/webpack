## tokenizes: tokens

```
at-keyword[0,8|1,8] whitespace[8,9] string[9,16|10,15] semicolon[16,17] whitespace[17,18] ident[18,19] colon[19,20] ident[20,25] whitespace[25,26] left-curly-bracket[26,27] whitespace[27,28] ident[28,35] colon[35,36] whitespace[36,37] string[37,43|38,42] semicolon[43,44] whitespace[44,45] right-curly-bracket[45,46] whitespace[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules[0]: AtRule[0,16] name="charset" name[1,8]
    prelude[0]: Whitespace[8,9] value=" "
    prelude[1]: String[9,16] value="UTF-8" value[10,15]
  rules[1]: QualifiedRule[18,46] block[26,46]
    prelude[0]: Ident[18,19] value="a"
    prelude[1]: Colon[19,20] value=":"
    prelude[2]: Ident[20,25] value="after"
    prelude[3]: Whitespace[25,26] value=" "
    declarations: Declaration[28,43] name="content" name[28,35] value[37,43]
      value: String[37,43] value="café" value[38,42]
```

## prints {"mode":"minify"}: code

```
a:after{content:"café"}
```

## prints {"mode":"beautify"}: code

```
@charset "UTF-8";
a:after {
  content: "café";
}

```

## prints {"mode":"copy"}: code

```
@charset "UTF-8";
a:after { content: "café"; }

```

## prints {"removeDeadRules":false,"print":"cssMinify","minimizer":{"asset":"a.css"}}: code

```
@charset "UTF-8";a:after{content:"café"}
── map
{"version":3,"file":"a.css","sources":["a.css"],"sourcesContent":["@charset \"UTF-8\";\na:after { content: \"café\"; }\n"],"names":[],"mappings":"iBACA"}
```
