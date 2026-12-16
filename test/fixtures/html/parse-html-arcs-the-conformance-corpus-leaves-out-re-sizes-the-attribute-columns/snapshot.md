## tokenizes: tokens

```
attr[3,8|10,11|9,10|11,12]" open[0,13|1,2] text[13,113] close[113,117|115,116] end=117
```

## parses: tree

```
Document[0,117]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,117] name="b" name[1,2] content[13,113] startTag[0,13] endTag[113,117]
        attributes: Attribute[3,12] name="class" value="c" name[3,8] value[10,11]
        childNodes: Text[13,113] value="xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
```

## parses: errors

```
warning[0,13]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<b class="c"
  >xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx</b
>
```

## prints {"mode":"minify"}: code

```
<b class=c>xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx</b>
```

## prints {"mode":"copy"}: code

```
<b class="c">xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx</b>
```
