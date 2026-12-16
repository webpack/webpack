## tokenizes: tokens

```
attr[8,12|14,30|13,14|30,31]" open[0,32|1,7] text[32,85] close[85,94|87,93] end=94
```

## parses: tree

```
Document[0,94]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,94] name="script" name[1,7] content[32,85] startTag[0,32] endTag[85,94]
        attributes: Attribute[8,31] name="type" value="application/json" name[8,12] value[14,30]
        childNodes: Text[32,85] value="{ \"n\" : 1e400 , \"s\" : \"a\\u0041\" , \"d\" : 1 , \"d\" : 2 }"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,32]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script type="application/json"
  >{ "n" : 1e400 , "s" : "a\u0041" , "d" : 1 , "d" : 2 }</script
>
```

## prints {"mode":"minify"}: code

```
<script type=application/json>{ "n" : 1e400 , "s" : "a\u0041" , "d" : 1 , "d" : 2 }</script>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<script type=application/json>{"n":1e400,"s":"a\u0041","d":1,"d":2}</script>
```

## prints {"mode":"copy"}: code

```
<script type="application/json">{ "n" : 1e400 , "s" : "a\u0041" , "d" : 1 , "d" : 2 }</script>
```
