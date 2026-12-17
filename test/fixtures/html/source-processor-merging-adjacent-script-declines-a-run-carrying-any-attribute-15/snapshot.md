## tokenizes: tokens

```
attr[8,13|14,15] open[0,16|1,7] text[16,19] close[19,28|21,27] open[28,36|29,35] text[36,39] close[39,48|41,47] end=48
```

## parses: tree

```
Document[0,48]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,28] name="script" name[1,7] content[16,19] startTag[0,16] endTag[19,28]
        attributes: Attribute[8,15] name="class" value="c" name[8,13] value[14,15]
        childNodes: Text[16,19] value="a()"
      childNodes[1]: Element[28,48] name="script" name[29,35] content[36,39] startTag[28,36] endTag[39,48]
        childNodes: Text[36,39] value="b()"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,16]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script class="c">a()</script><script>b()</script>
```

## prints {"mode":"minify"}: code

```
<script class=c>a()</script><script>b()</script>
```

## prints {"mode":"minify","mergeScripts":true}: code

```
<script class=c>a()</script><script>b()</script>
```

## prints {"mode":"copy"}: code

```
<script class=c>a()</script><script>b()</script>
```
