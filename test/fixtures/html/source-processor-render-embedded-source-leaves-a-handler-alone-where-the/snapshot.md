## tokenizes: tokens

```
attr[8,15|17,25|16,17|25,26]" attr[27,32|34,39|33,34|39,40]" open[0,41|1,7] text[41,42] close[42,51|44,50] end=51
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,51] name="button" name[1,7] content[41,42] startTag[0,41] endTag[42,51]
        attributes[0]: Attribute[8,26] name="onclick" value="foo( 1 )" name[8,15] value[17,25]
        attributes[1]: Attribute[27,40] name="title" value="  a  " name[27,32] value[34,39]
        childNodes: Text[41,42] value="x"
```

## parses: errors

```
warning[0,41]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<button onclick="foo( 1 )" title="  a  ">x</button>
```

## prints {"mode":"minify","renderEmbeddedSource":"decline"}: code

```
<button onclick="foo( 1 )" title="  a  ">x</button>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<button onclick="foo( 1 )" title="  a  ">x</button>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
javascript/event-handler:"foo( 1 )"
```

## prints {"mode":"minify","renderEmbeddedSource":"as-written"}: code

```
<button onclick="foo( 1 )" title="  a  ">x</button>
```
