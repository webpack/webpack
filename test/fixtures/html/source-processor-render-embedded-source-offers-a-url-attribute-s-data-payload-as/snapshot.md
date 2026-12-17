## tokenizes: tokens

```
attr[5,8|10,42|9,10|42,43]" open[0,44|1,4] attr[52,55|57,88|56,57|88,89]" open[44,90|45,51] close[90,99|92,98] attr[107,111|113,146|112,113|146,147]' open[99,148|100,106] close[148,157|150,156] end=157
```

## parses: tree

```
Document[0,157]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,44] name="img" selfClosing name[1,4] content[44,44] startTag[0,44]
        attributes: Attribute[5,43] name="src" value="data:image/svg+xml,<svg>  </svg>" name[5,8] value[10,42]
      childNodes[1]: Element[44,99] name="iframe" name[45,51] content[90,90] startTag[44,90] endTag[90,99]
        attributes: Attribute[52,89] name="src" value="  data:text/html,<p>  a  </p>  " name[52,55] value[57,88]
      childNodes[2]: Element[99,157] name="object" name[100,106] content[148,148] startTag[99,148] endTag[148,157]
        attributes: Attribute[107,147] name="data" value="data:application/json,{ \"a\" : 1 }" name[107,111] value[113,146]
```

## parses: errors

```
warning[0,44]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<img src="data:image/svg+xml,<svg>  </svg>" /><iframe
  src="  data:text/html,<p>  a  </p>  "
></iframe><object data='data:application/json,{ "a" : 1 }'></object>
```

## prints {"mode":"minify"}: code

```
<img src="data:image/svg+xml,<svg>  </svg>"><iframe src="data:text/html,<p>  a  </p>"></iframe><object data='data:application/json,{ "a" : 1 }'></object>
```

## prints {"mode":"minify","renderEmbeddedSource":"as-written"}: code

```
<img src="data:image/svg+xml,<svg>  </svg>"><iframe src="data:text/html,<p>  a  </p>"></iframe><object data='data:application/json,{ "a" : 1 }'></object>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<img src="data:image/svg+xml,<svg>  </svg>"><iframe src="data:text/html,<p>  a  </p>"></iframe><object data='data:application/json,{ "a" : 1 }'></object>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
svg:"<svg>  </svg>" html:"<p>  a  </p>" json:"{ \"a\" : 1 }"
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"svg":"<svg></svg>","html":"<p>a</p>","json":"{\"a\":1}"}}}: code

```
<img src="data:image/svg+xml,<svg></svg>"><iframe src="data:text/html,<p>a</p>"></iframe><object data='data:application/json,{"a":1}'></object>
```

## prints {"mode":"copy"}: code

```
<img src="data:image/svg+xml,<svg>  </svg>"><iframe src="  data:text/html,<p>  a  </p>  "></iframe><object data='data:application/json,{ "a" : 1 }'></object>
```
