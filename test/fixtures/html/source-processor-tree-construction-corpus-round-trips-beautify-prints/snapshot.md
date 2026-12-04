## tokenizes: tokens

```
warning[9,10]:missing-whitespace-before-doctype-name doctype[0,14|9,13|-1,-1|-1,-1] open[14,17|15,16] open[17,21|18,20] end=21
```

## parses: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,14] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[14,17] name="p" name[15,16] content[17,17] startTag[14,17]
      childNodes[1]: Element[17,21] name="li" name[18,20] content[21,21] startTag[17,21]
```

## parses: errors

```
warning[9,10]:missing-whitespace-before-doctype-name
```

## prints {"mode":"minify"}: code

```
<!doctypehtml><p></p><li>
```

## prints {"mode":"beautify"}: code

```
<!doctypehtml><p></p><li></li>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,14] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[14,17] name="p" name[15,16] content[17,17] startTag[14,17]
      childNodes[1]: Element[17,21] name="li" name[18,20] content[21,21] startTag[17,21]
```

## parses {"options":{"scripting":true}}: errors

```
warning[9,10]:missing-whitespace-before-doctype-name
```
