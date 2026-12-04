## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,13] colon[13,14] function[14,18|14,17] string[18,50|19,49] right-parenthesis[50,51] right-curly-bracket[51,52] delim[52,53] ident[53,54] left-curly-bracket[54,55] ident[55,65] colon[65,66] function[66,70|66,69] string[70,103|71,102] right-parenthesis[103,104] right-curly-bracket[104,105] end=105
```

## parses: tree

```
Stylesheet[0,105]
  rules[0]: QualifiedRule[0,52] block[2,52]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,51] name="background" name[3,13] value[14,51]
      value: Function[14,51] name="url" name[14,17]
        value: String[18,50] value="data:image/svg+xml,<svg></svg>" value[19,49]
  rules[1]: QualifiedRule[52,105] block[54,105]
    prelude[0]: Delim[52,53] value="."
    prelude[1]: Ident[53,54] value="b"
    declarations: Declaration[55,104] name="background" name[55,65] value[66,104]
      value: Function[66,104] name="url" name[66,69]
        value: String[70,103] value="data:text/css,a { color : red }" value[71,102]
```

## prints {"mode":"minify"}: code

```
.a{background:url(data:image/svg+xml,<svg></svg>)}.b{background:url("data:text/css,a { color : red }")}
```

## prints {"print":"cssMinify","renderEmbeddedSource":"offers"}: code

```
.a{background:url(data:image/svg+xml,<svg></svg>)}.b{background:url("data:text/css,a { color : red }")}
── map
{"version":3,"file":"index.css","sources":["index.css"],"sourcesContent":[".a{background:url(\"data:image/svg+xml,<svg></svg>\")}.b{background:url(\"data:text/css,a { color : red }\")}"],"names":[],"mappings":"AAAA,kDAAoD"}
```

## prints {"print":"cssMinify","renderEmbeddedSource":"offers"}: offers

```
svg:"<svg></svg>" css:"a { color : red }"
```

## prints {"print":"cssMinify","renderEmbeddedSource":{"name":"answers","options":{"svg":"<svg id=x/>"}}}: code

```
.a{background:url(data:image/svg+xml,<svg\ id=x/>)}.b{background:url("data:text/css,a { color : red }")}
── map
{"version":3,"file":"index.css","sources":["index.css"],"sourcesContent":[".a{background:url(\"data:image/svg+xml,<svg></svg>\")}.b{background:url(\"data:text/css,a { color : red }\")}"],"names":[],"mappings":"AAAA,mDAAoD"}
```

## prints {"print":"cssMinify","svg":true,"renderEmbeddedSource":"offers"}: code

```
.a{background:url(data:image/svg+xml,<svg/>)}.b{background:url("data:text/css,a { color : red }")}
── map
{"version":3,"file":"index.css","sources":["index.css"],"sourcesContent":[".a{background:url(\"data:image/svg+xml,<svg></svg>\")}.b{background:url(\"data:text/css,a { color : red }\")}"],"names":[],"mappings":"AAAA,6CAAoD"}
```

## prints {"print":"cssMinify","svg":true,"renderEmbeddedSource":"offers"}: offers

```
svg:"<svg></svg>" css:"a { color : red }"
```

## prints {"print":"cssMinify","svg":true,"renderEmbeddedSource":"decline"}: code

```
.a{background:url(data:image/svg+xml,<svg/>)}.b{background:url("data:text/css,a { color : red }")}
── map
{"version":3,"file":"index.css","sources":["index.css"],"sourcesContent":[".a{background:url(\"data:image/svg+xml,<svg></svg>\")}.b{background:url(\"data:text/css,a { color : red }\")}"],"names":[],"mappings":"AAAA,6CAAoD"}
```

## prints {"print":"cssMinify","renderEmbeddedSource":"offers","minimizer":{"asset":"a.css"}}: code

```
.a{background:url(data:image/svg+xml,<svg></svg>)}.b{background:url("data:text/css,a { color : red }")}
── map
{"version":3,"file":"a.css","sources":["a.css"],"sourcesContent":[".a{background:url(\"data:image/svg+xml,<svg></svg>\")}.b{background:url(\"data:text/css,a { color : red }\")}"],"names":[],"mappings":"AAAA,kDAAoD"}
```

## prints {"print":"cssMinify","renderEmbeddedSource":"offers","minimizer":{"asset":"a.css"}}: offers

```
svg:"<svg></svg>" css:"a { color : red }"
```

## prints {"print":"cssMinify","renderEmbeddedSource":{"name":"answers","options":{"svg":{"code":"<svg></svg>","warnings":["w"]}}},"minimizer":{"asset":"a.css"}}: code

```
.a{background:url(data:image/svg+xml,<svg></svg>)}.b{background:url("data:text/css,a { color : red }")}
── map
{"version":3,"file":"a.css","sources":["a.css"],"sourcesContent":[".a{background:url(\"data:image/svg+xml,<svg></svg>\")}.b{background:url(\"data:text/css,a { color : red }\")}"],"names":[],"mappings":"AAAA,kDAAoD"}
── warnings
w
```
