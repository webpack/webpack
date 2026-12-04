## tokenizes: tokens

```
text[0,18] open[18,25|19,24] close[25,33|27,32] end=33
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,18] value="&<b><"
      childNodes[1]: Element[18,33] name="table" name[19,24] content[25,25] startTag[18,25] endTag[25,33]
```

## parses: errors

```
warning[0,18]:expected-doctype-but-got-chars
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
      childNodes[0]: Text[0,18] value="&<b><"
      childNodes[1]: Element[18,33] name="table" name[19,24] content[25,25] startTag[18,25] endTag[25,33]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,18]:expected-doctype-but-got-chars
```
