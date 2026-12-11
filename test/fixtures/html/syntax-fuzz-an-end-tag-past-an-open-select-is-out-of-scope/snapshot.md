## tokenizes: tokens

```
open[0,5|1,4] open[5,14|6,12] warning[14,21]:end-tag-with-trailing-solidus close[14,21|16,19] text[21,22] end=22
```

## parses: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,22] name="dir" name[1,4] content[5,22] startTag[0,5]
        childNodes: Element[5,22] name="select" name[6,12] content[14,22] startTag[5,14]
          childNodes: Text[21,22] value="a"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[14,21]:end-tag-with-trailing-solidus warning[14,21]:unexpected-end-tag warning[22,22]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<dir><select
>a</select></dir>
```

## prints {"mode":"minify"}: code

```
<dir><select>a</select></dir>
```

## prints {"mode":"copy"}: code

```
<dir><select
></dir/>a
```
