## tokenizes: tokens

```
text[0,11] open[11,18|12,17] close[18,26|20,25] end=26
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,11] value="&<b><"
      childNodes[1]: Element[11,26] name="table" name[12,17] content[18,18] startTag[11,18] endTag[18,26]
```

## parses: errors

```
warning[0,11]:expected-doctype-but-got-chars
```

## prints {"mode":"minify"}: code

```
&&lt;b><<table></table>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,11] value="&<b><"
      childNodes[1]: Element[11,26] name="table" name[12,17] content[18,18] startTag[11,18] endTag[18,26]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,11]:expected-doctype-but-got-chars
```
