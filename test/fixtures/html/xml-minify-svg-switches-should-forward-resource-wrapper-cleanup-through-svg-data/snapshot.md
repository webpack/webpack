## tokenizes: tokens

```
attr[5,8|10,227|9,10|227,228]" open[0,229|1,4] end=229
```

## parses: tree

```
Document[0,229]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,229] name="img" selfClosing name[1,4] content[229,229] startTag[0,229]
        attributes: Attribute[5,228] name="src" value="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cdefs%3E%3Csymbol%20id%3D%22s%22%3E%3Cpath%2F%3E%3C%2Fsymbol%3E%3C%2Fdefs%3E%3Cuse%20href%3D%22%23s%22%20x%3D%220%22%2F%3E%3C%2Fsvg%3E" name[5,8] value[10,227]
```

## parses: errors

```
warning[0,229]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<img
  src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cdefs%3E%3Csymbol%20id%3D%22s%22%3E%3Cpath%2F%3E%3C%2Fsymbol%3E%3C%2Fdefs%3E%3Cuse%20href%3D%22%23s%22%20x%3D%220%22%2F%3E%3C%2Fsvg%3E"
/>
```

## prints {"mode":"minify"}: code

```
<img src=data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cdefs%3E%3Csymbol%20id%3D%22s%22%3E%3Cpath%2F%3E%3C%2Fsymbol%3E%3C%2Fdefs%3E%3Cuse%20href%3D%22%23s%22%20x%3D%220%22%2F%3E%3C%2Fsvg%3E>
```

## prints {"mode":"copy"}: code

```
<img src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cdefs%3E%3Csymbol%20id%3D%22s%22%3E%3Cpath%2F%3E%3C%2Fsymbol%3E%3C%2Fdefs%3E%3Cuse%20href%3D%22%23s%22%20x%3D%220%22%2F%3E%3C%2Fsvg%3E">
```

## prints {"print":"htmlMinify","svg":{"cleanupStructure":true}}: code

```
<img src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'><symbol id='s'><path/></symbol><use href='%23s'/></svg>">
```
