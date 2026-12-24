## tokenizes: tokens

```
comment[0,41|2,39|0,2]<? attr[46,51|53,79|52,53|79,80]" open[41,81|42,45] open[81,89|82,88] text[89,115] close[115,124|117,123] close[124,130|126,129] text[130,131] end=131
```

## parses: tree

```
Document[0,131]
  childNodes[0]: ProcessingInstruction[0,41] name="xml" value="version=\"1.0\" encoding=\"US-ASCII\""
  childNodes[1]: Element[41,130] name="svg" name[42,45] content[81,124] startTag[41,81] endTag[124,130]
    attributes: Attribute[46,80] name="xmlns" value="http://www.w3.org/2000/svg" name[46,51] value[53,79]
    childNodes: Element[81,124] name="script" name[82,88] content[89,115] startTag[81,89] endTag[115,124]
      childNodes: Text[89,115] value="window.message = \"\\u00E9\";"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="US-ASCII"?><svg xmlns="http://www.w3.org/2000/svg"><script>window.message = "\u00E9";</script></svg>
```

## prints {"print":"xmlMinify","javascript":{}}: code

```
<?xml version="1.0" encoding="US-ASCII"?><svg xmlns="http://www.w3.org/2000/svg"><script>window.message="\xe9";</script></svg>
```

## prints {"print":"xmlMinify","javascript":{"format":{"ascii_only":true}}}: code

```
<?xml version="1.0" encoding="US-ASCII"?><svg xmlns="http://www.w3.org/2000/svg"><script>window.message="\xe9";</script></svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="US-ASCII"?><svg xmlns="http://www.w3.org/2000/svg"><script>window.message = "\u00E9";</script></svg>

```

## prints {"print":"xmlMinify","javascript":{"format":{"ascii_only":false}}}: code

```
<?xml version="1.0" encoding="US-ASCII"?><svg xmlns="http://www.w3.org/2000/svg"><script>window.message = "\u00E9";</script></svg>

── warnings
Left as written: minification introduced non-ASCII text in a document declaring an encoding other than UTF-8
```

## prints {"print":"xmlMinify","minimizer":{"buffer":true},"javascript":{"format":{"ascii_only":false}}}: code

```
<?xml version="1.0" encoding="US-ASCII"?><svg xmlns="http://www.w3.org/2000/svg"><script>window.message = "\u00E9";</script></svg>

── warnings
Left as written: minification introduced non-ASCII text in a document declaring an encoding other than UTF-8
```

## prints {"print":"xmlMinify","javascript":{"format":{"ascii_only":false}},"renderEmbeddedSource":{"name":"answers","options":{"javascript":{"warnings":["declined"]}},"async":true}}: code

```
<?xml version="1.0" encoding="US-ASCII"?><svg xmlns="http://www.w3.org/2000/svg"><script>window.message = "\u00E9";</script></svg>

── warnings
declined
Left as written: minification introduced non-ASCII text in a document declaring an encoding other than UTF-8
```
