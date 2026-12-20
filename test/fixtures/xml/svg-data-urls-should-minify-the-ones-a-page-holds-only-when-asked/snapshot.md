## tokenizes: tokens

```
attr[5,8|10,101|9,10|101,102]" open[0,103|1,4] end=103
```

## parses: tree

```
Document[0,103]
  childNodes: Element[0,103] name="img" name[1,4] content[103,103] startTag[0,103]
    attributes: Attribute[5,102] name="src" value="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'  >  <rect   width='1' />  </svg>" name[5,8] value[10,101]
```

## prints {"mode":"beautify"}: code

```
<img
  src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'  >  <rect   width='1' />  </svg>"
></img>
```

## prints {"mode":"minify"}: code

```
<img src="data:image/svg+xml,&lt;svg xmlns='http://www.w3.org/2000/svg'  >  &lt;rect   width='1' />  &lt;/svg>"/>
```

## prints {"mode":"copy"}: code

```
<img src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'  >  <rect   width='1' />  </svg>">
```
