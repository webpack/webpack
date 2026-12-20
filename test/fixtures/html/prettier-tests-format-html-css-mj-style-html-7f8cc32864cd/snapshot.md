## tokenizes: tokens

```
open[0,6|1,5] text[6,8] open[8,18|9,17] text[18,52] close[52,63|54,62] text[63,65] close[65,72|67,71] text[72,73] end=73
```

## parses: tree

```
Document[0,73]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,72] name="mjml" name[1,5] content[6,65] startTag[0,6] endTag[65,72]
        childNodes[0]: Text[6,8] value="\n\n"
        childNodes[1]: Element[8,63] name="mj-style" name[9,17] content[18,52] startTag[8,18] endTag[52,63]
          childNodes: Text[18,52] value=" .should-not-format{\n  as: 'css'\n}"
        childNodes[2]: Text[63,65] value="\n\n"
      childNodes[1]: Text[72,73] value="\n"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<mjml>

<mj-style> .should-not-format{
  as: 'css'
}</mj-style>

</mjml>

```
