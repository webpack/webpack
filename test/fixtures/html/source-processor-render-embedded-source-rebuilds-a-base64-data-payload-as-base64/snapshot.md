## tokenizes: tokens

```
attr[3,7|9,54|8,9|54,55]" open[0,56|1,2] text[56,57] close[57,61|59,60] end=61
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,61] name="a" name[1,2] content[56,57] startTag[0,56] endTag[57,61]
        attributes: Attribute[3,55] name="href" value="data:application/json;base64,eyAiYSIgOiAxIH0=" name[3,7] value[9,54]
        childNodes: Text[56,57] value="x"
```

## parses: errors

```
warning[0,56]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<a href="data:application/json;base64,eyAiYSIgOiAxIH0=">x</a>
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"json":"{\"a\":1}"}}}: code

```
<a href="data:application/json;base64,eyJhIjoxfQ==">x</a>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<a href="data:application/json;base64,eyAiYSIgOiAxIH0=">x</a>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
json:"{ \"a\" : 1 }"
```
