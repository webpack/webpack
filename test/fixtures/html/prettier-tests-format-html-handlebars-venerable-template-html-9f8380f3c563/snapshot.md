## tokenizes: tokens

```
attr[8,10|12,26|11,12|26,27]" attr[28,32|34,60|33,34|60,61]" open[0,62|1,7] text[62,141] close[141,150|143,149] text[150,152] attr[160,164|166,192|165,166|192,193]" open[152,194|153,159] text[194,287] close[287,296|289,295] text[296,297] end=297
```

## parses: tree

```
Document[0,297]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,150] name="script" name[1,7] content[62,141] startTag[0,62] endTag[141,150]
        attributes[0]: Attribute[8,27] name="id" value="entry-template" name[8,10] value[12,26]
        attributes[1]: Attribute[28,61] name="type" value="text/x-handlebars-template" name[28,32] value[34,60]
        childNodes: Text[62,141] value="\n<div class=\"entry\">\n<h1>{{title}}</h1>\n<div class=\"body\">{{body}}</div></div>\n"
      childNodes[1]: Text[150,152] value="\n\n"
      childNodes[2]: Element[152,296] name="script" name[153,159] content[194,287] startTag[152,194] endTag[287,296]
        attributes: Attribute[160,193] name="type" value="text/x-handlebars-template" name[160,164] value[166,192]
        childNodes: Text[194,287] value="\n  {{component arg1='hey' arg2=(helper this.arg7 this.arg4) arg3=anotherone arg6=this.arg8}}\n"
      childNodes[3]: Text[296,297] value="\n"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,62]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script id="entry-template" type="text/x-handlebars-template">
<div class="entry">
<h1>{{title}}</h1>
<div class="body">{{body}}</div></div>
</script>

<script type="text/x-handlebars-template">
  {{component arg1='hey' arg2=(helper this.arg7 this.arg4) arg3=anotherone arg6=this.arg8}}
</script>

```

## prints {"mode":"minify"}: code

```
<script id=entry-template type=text/x-handlebars-template>
<div class="entry">
<h1>{{title}}</h1>
<div class="body">{{body}}</div></div>
</script><script type=text/x-handlebars-template>
  {{component arg1='hey' arg2=(helper this.arg7 this.arg4) arg3=anotherone arg6=this.arg8}}
</script>
```
