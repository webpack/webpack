## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,13] colon[13,14] function[14,18|14,17] string[18,40|19,39] right-parenthesis[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[2,42]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="c"
    declarations: Declaration[3,41] name="background" name[3,13] value[14,41]
      value: Function[14,41] name="url" name[14,17]
        value: String[18,40] value="data:text/css,a{b:c}" value[19,39]
```

## prints {"mode":"beautify"}: code

```
.c {
  background: url("data:text/css,a{b:c}");
}

```

## prints {"mode":"minify"}: code

```
.c{background:url(data:text/css,a{b:c})}
```

## prints {"mode":"copy"}: code

```
.c{background:url("data:text/css,a{b:c}")}
```

## prints {"print":"cssMinify","renderEmbeddedSource":"offers"}: code

```
.c{background:url(data:text/css,a{b:c})}
── map
{"version":3,"file":"index.css","sources":["index.css"],"sourcesContent":[".c{background:url(\"data:text/css,a{b:c}\")}"],"names":[],"mappings":"AAAA"}
```

## prints {"print":"cssMinify","renderEmbeddedSource":"offers"}: offers

```
css:"a{b:c}"
```
