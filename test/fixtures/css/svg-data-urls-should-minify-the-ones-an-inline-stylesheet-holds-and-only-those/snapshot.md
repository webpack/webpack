## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,17|13,16] string[17,110|18,109] right-parenthesis[110,111] right-curly-bracket[111,112] ident[112,113] left-curly-bracket[113,114] ident[114,124] colon[124,125] function[125,129|125,128] string[129,162|130,161] right-parenthesis[162,163] right-curly-bracket[163,164] end=164
```

## parses: tree

```
Stylesheet[0,164]
  rules[0]: QualifiedRule[0,112] block[1,112]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,111] name="background" name[2,12] value[13,111]
      value: Function[13,111] name="url" name[13,16]
        value: String[17,110] value="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'  >  <rect   width='1' />  </svg>" value[18,109]
  rules[1]: QualifiedRule[112,164] block[113,164]
    prelude: Ident[112,113] value="b"
    declarations: Declaration[114,163] name="background" name[114,124] value[125,163]
      value: Function[125,163] name="url" name[125,128]
        value: String[129,162] value="data:text/css,a { color : red }" value[130,161]
```

## prints {"mode":"beautify"}: code

```
a {
  background: url(
    "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'  >  <rect   width='1' />  </svg>"
  );
}
b {
  background: url("data:text/css,a { color : red }");
}

```

## prints {"mode":"minify"}: code

```
a{background:url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'  >  <rect   width='1' />  </svg>")}b{background:url("data:text/css,a { color : red }")}
```

## prints {"mode":"copy"}: code

```
a{background:url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'  >  <rect   width='1' />  </svg>")}b{background:url("data:text/css,a { color : red }")}
```

## prints {"print":"cssMinify","svg":true}: code

```
a{background:url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'>  <rect width='1'/>  </svg>")}b{background:url("data:text/css,a { color : red }")}
── map
{"version":3,"file":"index.css","sources":["index.css"],"sourcesContent":["a{background:url(\"data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'  >  <rect   width='1' />  </svg>\")}b{background:url(\"data:text/css,a { color : red }\")}"],"names":[],"mappings":"AAAA,2GAAgH"}
```

## prints {"print":"cssMinify","svg":true,"renderEmbeddedSource":{"name":"answers","options":{"css":"a{color:red}"}}}: code

```
a{background:url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'>  <rect width='1'/>  </svg>")}b{background:url(data:text/css,a{color:red})}
── map
{"version":3,"file":"index.css","sources":["index.css"],"sourcesContent":["a{background:url(\"data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'  >  <rect   width='1' />  </svg>\")}b{background:url(\"data:text/css,a { color : red }\")}"],"names":[],"mappings":"AAAA,2GAAgH"}
```

## prints {"print":"cssMinify","svg":true,"renderEmbeddedSource":{"name":"answers","options":{"svg":"<svg/>"}}}: code

```
a{background:url(data:image/svg+xml,<svg/>)}b{background:url("data:text/css,a { color : red }")}
── map
{"version":3,"file":"index.css","sources":["index.css"],"sourcesContent":["a{background:url(\"data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'  >  <rect   width='1' />  </svg>\")}b{background:url(\"data:text/css,a { color : red }\")}"],"names":[],"mappings":"AAAA,4CAAgH"}
```
