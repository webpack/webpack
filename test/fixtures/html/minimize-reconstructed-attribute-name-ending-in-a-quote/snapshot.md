## tokenizes: tokens

```
warning[3,4]:unexpected-solidus-in-tag warning[3,4]:unexpected-character-in-attribute-name attr[3,4|-1,-1] open[0,5|1,2] open[5,15|6,13] close[15,19|17,18] text[19,20] end=20
```

## parses: tree

```
Document[0,20]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,5] name="u" name[1,2] content[5,5] startTag[0,5]
        attributes: Attribute[3,4] name="\"" name[3,4]
      childNodes[1]: Element[5,20] name="section" name[6,13] content[15,20] startTag[5,15]
        childNodes[0]: Element[0,19] name="u"
          attributes: Attribute[-1,-1] name="\""
        childNodes[1]: Text[19,20] value="\n"
```

## parses: errors

```
warning[3,4]:unexpected-solidus-in-tag warning[3,4]:unexpected-character-in-attribute-name warning[0,5]:expected-doctype-but-got-start-tag warning[15,19]:adoption-agency-1.3 warning[20,20]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<u/"></u><section><u "></u>
</section>
```

## prints {"mode":"minify"}: code

```
<u/"=""></u><section><u "=""></u>
</section>
```

## prints {"mode":"copy"}: code

```
<u/"><section ></u>

```
