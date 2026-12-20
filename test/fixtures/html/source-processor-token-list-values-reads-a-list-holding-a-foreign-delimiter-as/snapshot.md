## tokenizes: tokens

```
attr[6,11|13,53|12,13|53,54]" attr[55,59|60,61] open[0,62|1,5] end=62
```

## parses: tree

```
Document[0,62]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,62] name="link" selfClosing name[1,5] content[62,62] startTag[0,62]
        attributes[0]: Attribute[6,54] name="class" value="btn{% if active %} btn-active{% endif %}" name[6,11] value[13,53]
        attributes[1]: Attribute[55,61] name="href" value="x" name[55,59] value[60,61]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,62]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<link class="btn{% if active %} btn-active{% endif %}" href="x" />
```

## prints {"mode":"minify"}: code

```
<link class="btn{% if active %} btn-active{% endif %}" href=x>
```

## prints {"mode":"copy"}: code

```
<link class="btn{% if active %} btn-active{% endif %}" href=x>
```
