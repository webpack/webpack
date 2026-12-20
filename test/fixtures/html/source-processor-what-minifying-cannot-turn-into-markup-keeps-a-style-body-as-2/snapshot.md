## tokenizes: tokens

```
open[0,8|1,7] text[8,40] close[40,49|42,48] open[49,52|50,51] text[52,53] close[53,57|55,56] end=57
```

## parses: tree

```
Document[0,57]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,49] name="script" name[1,7] content[8,40] startTag[0,8] endTag[40,49]
        childNodes: Text[8,40] value="/* </style> */f(\"<\\/script><b>\")"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[49,57] name="p" name[50,51] content[52,53] startTag[49,52] endTag[53,57]
        childNodes: Text[52,53] value="x"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script>/* </style> */f("<\/script><b>")</script><p>x</p>
```

## prints {"mode":"minify"}: code

```
<script>/* </style> */f("<\/script><b>")</script><p>x
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"javascript/script":"f(\"</script><b>\")"}}}: code

```
<script>/* </style> */f("<\/script><b>")</script><p>x
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<script>/* </style> */f("<\/script><b>")</script><p>x
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
javascript/script:"/* </style> */f(\"<\\/script><b>\")"
```
