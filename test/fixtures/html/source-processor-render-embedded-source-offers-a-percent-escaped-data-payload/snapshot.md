## tokenizes: tokens

```
attr[3,7|9,58|8,9|58,59]" open[0,60|1,2] text[60,61] close[61,65|63,64] attr[68,72|74,129|73,74|129,130]" open[65,131|66,67] text[131,132] close[132,136|134,135] end=136
```

## parses: tree

```
Document[0,136]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,65] name="a" name[1,2] content[60,61] startTag[0,60] endTag[61,65]
        attributes: Attribute[3,59] name="href" value="data:application/json,%7B%20%22a%22%20:%201%20%7D" name[3,7] value[9,58]
        childNodes: Text[60,61] value="a"
      childNodes[1]: Element[65,136] name="a" name[66,67] content[131,132] startTag[65,131] endTag[132,136]
        attributes: Attribute[68,130] name="href" value="data:application/json,{ \"b\" : \"#\" }" name[68,72] value[74,129]
        childNodes: Text[131,132] value="b"
```

## parses: errors

```
warning[0,60]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<a href="data:application/json,%7B%20%22a%22%20:%201%20%7D">a</a><a
  href='data:application/json,{ "b" : "#" }'
  >b</a
>
```

## prints {"mode":"minify"}: code

```
<a href=data:application/json,%7B%20%22a%22%20:%201%20%7D>a</a><a href='data:application/json,{ "b" : "#" }'>b</a>
```

## prints {"mode":"minify","renderEmbeddedSource":"as-written"}: code

```
<a href=data:application/json,%7B%20%22a%22%20:%201%20%7D>a</a><a href='data:application/json,{ "b" : "#" }'>b</a>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<a href=data:application/json,%7B%20%22a%22%20:%201%20%7D>a</a><a href='data:application/json,{ "b" : "#" }'>b</a>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
json:"{ \"a\" : 1 }"
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"json":"{\"a\":1}"}}}: code

```
<a href='data:application/json,{"a":1}'>a</a><a href='data:application/json,{ "b" : "#" }'>b</a>
```

## prints {"mode":"copy"}: code

```
<a href="data:application/json,%7B%20%22a%22%20:%201%20%7D">a</a><a href="data:application/json,{ &quot;b&quot; : &quot;#&quot; }">b</a>
```
