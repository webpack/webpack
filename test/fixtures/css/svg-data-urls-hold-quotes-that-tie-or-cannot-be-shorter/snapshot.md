## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,17|13,16] string[17,95|18,94] right-parenthesis[95,96] right-curly-bracket[96,97] whitespace[97,98] ident[98,99] left-curly-bracket[99,100] ident[100,110] colon[110,111] function[111,115|111,114] string[115,177|116,176] right-parenthesis[177,178] right-curly-bracket[178,179] whitespace[179,180] end=180
```

## parses: tree

```
Stylesheet[0,180]
  rules[0]: QualifiedRule[0,97] block[1,97]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,96] name="background" name[2,12] value[13,96]
      value: Function[13,96] name="url" name[13,16]
        value: String[17,95] value="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'  a=\"'\" b='x' />" value[18,94]
  rules[1]: QualifiedRule[98,179] block[99,179]
    prelude: Ident[98,99] value="b"
    declarations: Declaration[100,178] name="background" name[100,110] value[111,178]
      value: Function[111,178] name="url" name[111,114]
        value: String[115,177] value="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'/>" value[116,176]
```

## prints {"mode":"beautify"}: code

```
a {
  background: url(
    "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'  a=\"'\" b='x' />"
  );
}
b {
  background: url(
    "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'/>"
  );
}

```

## prints {"mode":"minify"}: code

```
a{background:url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'  a=\"'\" b='x' />")}b{background:url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'/>")}
```

## prints {"print":"cssMinify","svg":true}: code

```
a{background:url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'  a=\"'\" b='x' />")}b{background:url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'/>")}
── map
{"version":3,"file":"index.css","sources":["index.css"],"sourcesContent":["a{background:url(\"data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'  a=\\\"'\\\" b='x' />\")}\nb{background:url(\"data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'/>\")}\n"],"names":[],"mappings":"AAAA,iGACA"}
```

## prints {"print":"cssMinify"}: code

```
a{background:url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'  a=\"'\" b='x' />")}b{background:url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'/>")}
── map
{"version":3,"file":"index.css","sources":["index.css"],"sourcesContent":["a{background:url(\"data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'  a=\\\"'\\\" b='x' />\")}\nb{background:url(\"data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'/>\")}\n"],"names":[],"mappings":"AAAA,iGACA"}
```

## prints {"mode":"copy"}: code

```
a{background:url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'  a=\"'\" b='x' />")}
b{background:url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'/>")}

```
