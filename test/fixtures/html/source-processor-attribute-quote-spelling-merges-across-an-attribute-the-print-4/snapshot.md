## tokenizes: tokens

```
attr[8,12|13,19] open[0,20|1,7] text[20,27] close[27,36|29,35] open[36,44|37,43] text[44,51] close[51,60|53,59] end=60
```

## parses: tree

```
Document[0,60]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,36] name="script" name[1,7] content[20,27] startTag[0,20] endTag[27,36]
        attributes: Attribute[8,19] name="type" value="module" name[8,12] value[13,19]
        childNodes: Text[20,27] value="var a=1"
      childNodes[1]: Element[36,60] name="script" name[37,43] content[44,51] startTag[36,44] endTag[51,60]
        childNodes: Text[44,51] value="var b=2"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,20]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script type="module">var a=1</script><script>var b=2</script>
```

## prints {"mode":"minify"}: code

```
<script type=module>var a=1</script><script>var b=2</script>
```

## prints {"mode":"minify","removeRedundantAttributes":"all","mergeScripts":true}: code

```
<script type=module>var a=1</script><script>var b=2</script>
```

## prints {"mode":"copy"}: code

```
<script type=module>var a=1</script><script>var b=2</script>
```
