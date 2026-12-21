## tokenizes: tokens

```
open[0,9|1,8] open[9,16|10,14|14,15]/ open[16,20|17,19] attr[23,27|28,29] open[20,30|21,22] open[30,37|31,36] close[37,47|39,46] open[47,55|48,54] open[55,62|56,61] open[62,66|63,65] end=66
```

## parses: tree

```
Document[0,66]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[9,16] name="math" mathml selfClosing name[10,14] content[16,16] startTag[9,16]
      childNodes[1]: Element[16,66] name="h2" name[17,19] content[20,66] startTag[16,20]
        childNodes: Element[20,66] name="a" name[21,22] content[30,66] startTag[20,30]
          attributes: Attribute[23,29] name="href" value="x" name[23,27] value[28,29]
          childNodes[0]: Element[30,37] name="input" selfClosing name[31,36] content[37,37] startTag[30,37]
          childNodes[1]: Element[47,55] name="source" selfClosing name[48,54] content[55,55] startTag[47,55]
          childNodes[2]: Element[62,66] name="mi" name[63,65] content[66,66] startTag[62,66]
```

## parses: errors

```
warning[0,9]:expected-doctype-but-got-start-tag warning[0,9]:unexpected-start-tag-ignored warning[37,47]:unexpected-end-tag warning[55,62]:unexpected-start-tag-ignored warning[66,66]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<math /><h2><a href="x"><input /><source /><mi></mi></a></h2>
```

## prints {"mode":"minify"}: code

```
<math/><h2><a href=x><input><source><mi></mi></a></h2>
```

## prints {"mode":"beautify","fragmentContext":"table"}: code

```
<caption
  ><math /><h2><a href="x"><input /></a></h2></caption
><source /><thead></thead><mi></mi>
```

## prints {"mode":"minify","fragmentContext":"table"}: code

```
<caption><math/><h2><a href=x><input></a></h2></caption><source><thead></thead><mi></mi>
```

## prints {"mode":"copy"}: code

```
<caption><math/><h2><a href=x><input></caption><source><thead><mi>
```

## parses {"options":{"fragmentContext":"table","scripting":true}}: tree

```
Document[0,66]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,47] name="caption" name[1,8] content[9,37] startTag[0,9] endTag[37,47]
      childNodes[0]: Element[9,16] name="math" mathml selfClosing name[10,14] content[16,16] startTag[9,16]
      childNodes[1]: Element[16,37] name="h2" name[17,19] content[20,37] startTag[16,20]
        childNodes: Element[20,37] name="a" name[21,22] content[30,37] startTag[20,30]
          attributes: Attribute[23,29] name="href" value="x" name[23,27] value[28,29]
          childNodes: Element[30,37] name="input" selfClosing name[31,36] content[37,37] startTag[30,37]
    childNodes[1]: Element[47,55] name="source" selfClosing name[48,54] content[55,55] startTag[47,55]
    childNodes[2]: Element[55,66] name="thead" name[56,61] content[62,66] startTag[55,62]
    childNodes[3]: Element[62,66] name="mi" name[63,65] content[66,66] startTag[62,66]
```

## parses {"options":{"fragmentContext":"table","scripting":true}}: errors

```
warning[37,47]:expected-one-end-tag-but-got-another warning[47,55]:unexpected-start-tag-implies-table-voodoo warning[62,66]:unexpected-start-tag-implies-table-voodoo warning[66,66]:expected-closing-tag-but-got-eof
```
