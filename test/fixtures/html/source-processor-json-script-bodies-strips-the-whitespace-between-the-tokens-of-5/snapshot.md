## tokenizes: tokens

```
attr[8,12|14,30|13,14|30,31]" open[0,32|1,7] text[32,51] close[51,60|53,59] end=60
```

## parses: tree

```
Document[0,60]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,60] name="script" name[1,7] content[32,51] startTag[0,32] endTag[51,60]
        attributes: Attribute[8,31] name="type" value="speculationrules" name[8,12] value[14,30]
        childNodes: Text[32,51] value="{ \"a\" : [ 1 , 2 ] }"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,32]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script type="speculationrules">{ "a" : [ 1 , 2 ] }</script>
```

## prints {"mode":"minify"}: code

```
<script type=speculationrules>{ "a" : [ 1 , 2 ] }</script>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<script type=speculationrules>{"a":[1,2]}</script>
```
