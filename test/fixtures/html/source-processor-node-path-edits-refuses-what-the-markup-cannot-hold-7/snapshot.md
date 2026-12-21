## tokenizes: tokens

```
open[0,8|1,7] text[8,9] close[9,18|11,17] end=18
```

## parses: tree

```
Document[0,18]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,18] name="script" name[1,7] content[8,9] startTag[0,8] endTag[9,18]
        childNodes: Text[8,9] value="a"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script>a</script>
```

## prints {"mode":"beautify","visit":{"types":["Element"],"fields":["source"],"exit":false,"at":[{"type":"Element","name":"script","do":"insert","args":[{"Field":"childNodes"},{"node":"parent"}]}]}}: visits

```
Element[0,0] source=""
Element[0,0] source=""
Element[0,18] source="<script>a</script>" !insert: html syntax: an Element cannot be put inside itself
Element[0,0] source=""
```

## prints {"mode":"minify","visit":{"types":["Text"],"fields":["source"],"exit":false,"at":[{"type":"Text","do":"setValue","args":["b<!--c"]}]}}: code

```
<script>b<!--c</script>
```

## prints {"mode":"minify","visit":{"types":["Text"],"fields":["source"],"exit":false,"at":[{"type":"Text","do":"setValue","args":["b<!--c"]}]}}: visits

```
Text[8,9] source="a" !setValue
```

## prints {"mode":"beautify","visit":{"types":["Text"],"fields":["source"],"exit":false,"at":[{"type":"Text","do":"setValue","args":["<!--<script>"]}]}}: visits

```
Text[8,9] source="a" !setValue: html syntax: a <script>'s text cannot hold "<!--" before "<script": its end tag would no longer end it
```
