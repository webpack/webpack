## tokenizes: tokens

```
attr[6,14|16,29|15,16|29,30]" open[0,31|1,5] open[31,38|32,37] close[38,45|40,44] end=45
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,31] name="form" name[1,5] content[31,31] startTag[0,31]
        attributes: Attribute[6,30] name="onsubmit" value="return  false" name[6,14] value[16,29]
        childNodes: Element[31,38] name="input" selfClosing name[32,37] content[38,38] startTag[31,38]
```

## parses: errors

```
warning[0,31]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<form onsubmit="return  false"><input></form>
```

## prints {"mode":"minify","renderEmbeddedSource":"as-written"}: code

```
<form onsubmit="return  false"><input></form>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<form onsubmit="return  false"><input></form>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
javascript/event-handler:"return  false"
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"javascript/event-handler":"return!1"}}}: code

```
<form onsubmit=return!1><input></form>
```

## prints {"print":"htmlMinify","renderEmbeddedSource":{"name":"answers","options":{"javascript/event-handler":"return!1"}}}: code

```
<form onsubmit=return!1><input></form>
```

## prints {"print":"htmlMinify","renderEmbeddedSource":"offers"}: code

```
<form onsubmit="return  false"><input></form>
```

## prints {"print":"htmlMinify","renderEmbeddedSource":"offers"}: offers

```
javascript/event-handler:"return  false"
```
