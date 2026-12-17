## tokenizes: tokens

```
open[0,5|1,4] text[5,7] end=7
```

## parses: tree

```
Document[0,7]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,7] name="pre" name[1,4] content[5,7] startTag[0,5]
        childNodes: Text[5,7] value="y"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[7,7]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<pre>
y</pre>
```

## prints {"mode":"copy"}: code

```
<pre>
y
```

## prints {"mode":"minify"}: code

```
<pre>y</pre>
```
