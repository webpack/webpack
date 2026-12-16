## tokenizes: tokens

```
attr[8,12|14,30|13,14|30,31]" open[0,32|1,7] text[32,42] close[42,51|44,50] attr[59,63|65,84|64,65|84,85]" open[51,86|52,58] text[86,96] close[96,105|98,104] end=105
```

## parses: tree

```
Document[0,105]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,51] name="script" name[1,7] content[32,42] startTag[0,32] endTag[42,51]
        attributes: Attribute[8,31] name="type" value="application/json" name[8,12] value[14,30]
        childNodes: Text[32,42] value="{ \"a\": 1 }"
      childNodes[1]: Element[51,105] name="script" name[52,58] content[86,96] startTag[51,86] endTag[96,105]
        attributes: Attribute[59,85] name="type" value="application/ld+json" name[59,63] value[65,84]
        childNodes: Text[86,96] value="{ \"b\": 2 }"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,32]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script type="application/json">{ "a": 1 }</script><script
  type="application/ld+json"
  >{ "b": 2 }</script
>
```

## prints {"mode":"minify"}: code

```
<script type=application/json>{ "a": 1 }</script><script type=application/ld+json>{ "b": 2 }</script>
```

## prints {"mode":"minify","renderEmbeddedSource":"as-written"}: code

```
<script type=application/json>{ "a": 1 }</script><script type=application/ld+json>{ "b": 2 }</script>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<script type=application/json>{ "a": 1 }</script><script type=application/ld+json>{ "b": 2 }</script>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
json:"{ \"a\": 1 }" json:"{ \"b\": 2 }"
```

## prints {"mode":"copy"}: code

```
<script type="application/json">{ "a": 1 }</script><script type="application/ld+json">{ "b": 2 }</script>
```
