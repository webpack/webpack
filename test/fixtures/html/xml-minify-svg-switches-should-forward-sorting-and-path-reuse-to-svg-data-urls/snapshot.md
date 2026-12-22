## tokenizes: tokens

```
attr[5,8|10,201|9,10|201,202]' open[0,203|1,4] end=203
```

## parses: tree

```
Document[0,203]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,203] name="img" selfClosing name[1,4] content[203,203] startTag[0,203]
        attributes: Attribute[5,202] name="src" value="data:image/svg+xml,<svg xmlns=\"http://www.w3.org/2000/svg\"><g><path id=\"p\" d=\"M0 0L10 20L20 10z\" fill=\"black\" stroke=\"none\"/><path d=\"M0 0L10 20L20 10z\" fill=\"black\" stroke=\"none\"/></g></svg>" name[5,8] value[10,201]
```

## parses: errors

```
warning[0,203]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<img
  src='data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg"><g><path id="p" d="M0 0L10 20L20 10z" fill="black" stroke="none"/><path d="M0 0L10 20L20 10z" fill="black" stroke="none"/></g></svg>'
/>
```

## prints {"mode":"minify"}: code

```
<img src='data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg"><g><path id="p" d="M0 0L10 20L20 10z" fill="black" stroke="none"/><path d="M0 0L10 20L20 10z" fill="black" stroke="none"/></g></svg>'>
```

## prints {"mode":"copy"}: code

```
<img src='data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg"><g><path id="p" d="M0 0L10 20L20 10z" fill="black" stroke="none"/><path d="M0 0L10 20L20 10z" fill="black" stroke="none"/></g></svg>'>
```

## prints {"print":"htmlMinify","svg":{"cleanupStructure":true,"reusePaths":true,"sortDefinitions":true,"mergePaths":true}}: code

```
<img src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'><path id='p' d='M0 0L10 20L20 10z' fill='black' stroke='none'/><use href='%23p'/></svg>">
```
