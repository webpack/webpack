## tokenizes: tokens

```
warning[9,10]:missing-whitespace-before-doctype-name doctype[0,14|9,13|-1,-1|-1,-1] open[14,17|15,16] close[17,21|19,20] open[21,25|22,24] close[25,30|27,29] end=30
```

## parses: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,14] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[14,21] name="p" name[15,16] content[17,17] startTag[14,17] endTag[17,21]
      childNodes[1]: Element[21,30] name="li" name[22,24] content[25,25] startTag[21,25] endTag[25,30]
```

## parses: errors

```
warning[9,10]:missing-whitespace-before-doctype-name
```

## prints {"mode":"minify"}: code

```
<!doctypehtml><p></p><li>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,14] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[14,21] name="p" name[15,16] content[17,17] startTag[14,17] endTag[17,21]
      childNodes[1]: Element[21,30] name="li" name[22,24] content[25,25] startTag[21,25] endTag[25,30]
```

## parses {"options":{"scripting":true}}: errors

```
warning[9,10]:missing-whitespace-before-doctype-name
```
