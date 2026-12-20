## tokenizes: tokens

```
attr[7,11|13,61|12,13|61,62]" open[0,63|1,6] text[63,84] close[84,92|86,91] end=92
```

## parses: tree

```
Document[0,92]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,92] name="style" name[1,6] content[63,84] startTag[0,63] endTag[84,92]
        attributes: Attribute[7,62] name="type" value="text/css" name[7,11] value[13,61]
        childNodes: Text[63,84] value=".a {  color : red ; }"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,63]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style type="&#x74;&#x65;&#x78;&#x74;&#x2f;&#x63;&#x73;&#x73;"
  >.a {  color : red ; }</style
>
```

## prints {"mode":"minify"}: code

```
<style type=text/css>.a {  color : red ; }</style>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<style type=text/css>.a{color:red}</style>
```

## prints {"mode":"copy"}: code

```
<style type="&#x74;&#x65;&#x78;&#x74;&#x2f;&#x63;&#x73;&#x73;">.a {  color : red ; }</style>
```
