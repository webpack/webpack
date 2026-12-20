## tokenizes: tokens

```
open[0,6|1,5] open[6,13|7,12] open[13,17|14,16] close[17,22|19,21] close[22,30|24,29] close[30,37|32,36] end=37
```

## parses: tree

```
Document[0,37]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,37] name="math" mathml name[1,5] content[6,30] startTag[0,6] endTag[30,37]
        childNodes: Element[6,30] name="tbody" mathml name[7,12] content[13,22] startTag[6,13] endTag[22,30]
          childNodes: Element[13,22] name="mo" mathml name[14,16] content[17,17] startTag[13,17] endTag[17,22]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<math><tbody><mo></mo></tbody></math>
```

## parses {"options":{"fragmentContext":"tbody","scripting":true}}: tree

```
Document[0,37]
  childNodes: Element[0,0] name="html"
    childNodes: Element[0,37] name="math" mathml name[1,5] content[6,30] startTag[0,6] endTag[30,37]
      childNodes: Element[6,30] name="tbody" mathml name[7,12] content[13,22] startTag[6,13] endTag[22,30]
        childNodes: Element[13,22] name="mo" mathml name[14,16] content[17,17] startTag[13,17] endTag[17,22]
```

## parses {"options":{"fragmentContext":"tbody","scripting":true}}: errors

```
warning[0,6]:unexpected-start-tag-implies-table-voodoo
```
