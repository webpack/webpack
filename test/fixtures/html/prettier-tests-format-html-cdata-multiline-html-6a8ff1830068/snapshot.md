## tokenizes: tokens

```
warning[0,9]:cdata-in-html-content comment[0,20|2,19|0,2]<! text[20,82] close[82,94|84,93] text[94,99] warning[99,108]:cdata-in-html-content comment[99,162|101,161|99,101]<! text[162,163] end=163
```

## parses: tree

```
Document[0,163]
  childNodes[0]: Comment[0,20] value="[CDATA[<app-alert"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[23,99] value="Preserve     all spaces and line breaks.\n  {{ untouched }}\n]]>\n\n"
      childNodes[1]: Comment[99,162] value="[CDATA[\n\n\n     Preserve     all spaces and line breaks.\n\n\n]]"
      childNodes[2]: Text[162,163] value="\n"
```

## parses: errors

```
warning[0,9]:cdata-in-html-content warning[23,82]:expected-doctype-but-got-chars warning[82,94]:unexpected-end-tag warning[99,108]:cdata-in-html-content
```

## prints {"mode":"beautify"}: code

```
<![CDATA[<app-alert>
  Preserve     all spaces and line breaks.
  {{ untouched }}
</app-alert>]]>

<![CDATA[


     Preserve     all spaces and line breaks.


]]>

```

## prints {"mode":"minify"}: code

```
Preserve     all spaces and line breaks.
  {{ untouched }}
]]>



```

## prints {"mode":"copy"}: code

```
<![CDATA[<app-alert>
  Preserve     all spaces and line breaks.
  {{ untouched }}
</app-alert>]]>

<![CDATA[


     Preserve     all spaces and line breaks.


]]>

```
