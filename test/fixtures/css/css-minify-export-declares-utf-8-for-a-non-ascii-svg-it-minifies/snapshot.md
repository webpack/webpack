## tokenizes: tokens

```
at-keyword[0,8|1,8] whitespace[8,9] string[9,16|10,15] semicolon[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,29] colon[29,30] function[30,34|30,33] string[34,67|35,66] right-parenthesis[67,68] right-curly-bracket[68,69] end=69
```

## parses: tree

```
Stylesheet[0,69]
  rules[0]: AtRule[0,16] name="charset" name[1,8]
    prelude[0]: Whitespace[8,9] value=" "
    prelude[1]: String[9,16] value="utf-8" value[10,15]
  rules[1]: QualifiedRule[17,69] block[18,69]
    prelude: Ident[17,18] value="a"
    declarations: Declaration[19,68] name="background" name[19,29] value[30,68]
      value: Function[30,68] name="url" name[30,33]
        value: String[34,67] value="data:image/svg+xml,<svg>é</svg>" value[35,66]
```

## prints {"mode":"minify"}: code

```
a{background:url(data:image/svg+xml,<svg>é</svg>)}
```

## prints {"print":"cssMinify","svg":true}: code

```
@charset "UTF-8";a{background:url(data:image/svg+xml,<svg>é</svg>)}
── map
{"version":3,"file":"index.css","sources":["index.css"],"sourcesContent":["@charset \"utf-8\";a{background:url(\"data:image/svg+xml,<svg>é</svg>\")}"],"names":[],"mappings":"iBAAiB"}
```
