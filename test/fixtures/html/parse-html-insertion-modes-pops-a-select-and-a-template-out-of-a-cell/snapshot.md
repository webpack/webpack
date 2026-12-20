## tokenizes: tokens

```
open[0,6|1,5] open[6,13|7,12] open[13,17|14,16] open[17,21|18,20] open[21,29|22,28] open[29,39|30,38] text[39,42] close[42,53|44,52] open[53,62|54,61] text[62,63] close[63,71|65,70] end=71
```

## parses: tree

```
Document[0,71]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,71] name="body" name[1,5] content[6,71] startTag[0,6]
      childNodes: Element[6,71] name="table" name[7,12] content[13,63] startTag[6,13] endTag[63,71]
        childNodes[0]: Element[13,53] name="tbody" name[14,16] content[17,53]
          childNodes: Element[13,53] name="tr" name[14,16] content[17,53] startTag[13,17]
            childNodes: Element[17,53] name="td" name[18,20] content[21,53] startTag[17,21]
              childNodes: Element[21,53] name="select" name[22,28] content[29,53] startTag[21,29]
                childNodes: Element[29,53] name="template" name[30,38] content[39,42] startTag[29,39] endTag[42,53]
                  content: DocumentFragment[0,0]
                    childNodes: Text[39,42] value="Foo"
        childNodes[1]: Element[53,71] name="caption" name[54,61] content[62,71] startTag[53,62]
          childNodes: Text[62,63] value="A"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[53,62]:unexpected-cell-end-tag
```

## prints {"mode":"beautify"}: code

```
<body
  ><table
    ><tr
      ><td><select><template>Foo</template></select></td></tr
    ></tbody><caption>A</caption></table
  ></body
>
```

## prints {"mode":"minify"}: code

```
<body><table><tr><td><select><template>Foo</template></select></tbody><caption>A</table></body>
```

## prints {"mode":"copy"}: code

```
<body><table><tr><td><select><template>Foo</template><caption>A</table>
```
