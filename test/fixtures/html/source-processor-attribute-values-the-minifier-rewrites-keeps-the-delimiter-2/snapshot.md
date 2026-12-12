## tokenizes: tokens

```
attr[3,8|10,34|9,10|34,35]" open[0,36|1,2] text[36,37] end=37
```

## parses: tree

```
Document[0,37]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,37] name="p" name[1,2] content[36,37] startTag[0,36]
        attributes: Attribute[3,35] name="class" value="\"\"\"\"' x " name[3,8] value[10,34]
        childNodes: Text[36,37] value="t"
```

## parses: errors

```
warning[0,36]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p class="&#34;&#34;&#34;&#34;' x ">t</p>
```

## prints {"mode":"minify"}: code

```
<p class='""""&#39; x'>t
```

## prints {"mode":"minify","transforms":{"normalizeAttributeQuotes":false}}: code

```
<p class="&quot;&quot;&quot;&quot;' x">t
```

## prints {"mode":"copy"}: code

```
<p class="&#34;&#34;&#34;&#34;' x ">t
```
