## tokenizes: tokens

```
open[0,8|1,7] text[8,27] close[27,36|29,35] end=36
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,36] name="script" name[1,7] content[8,27] startTag[0,8] endTag[27,36]
        childNodes: Text[8,27] value="if (a < b) { x(); }"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<script>if (a < b) { x(); }</script>
```

## prints {"print":"htmlMinify"}: code

```
<script>if (a < b) { x(); }</script>
```
