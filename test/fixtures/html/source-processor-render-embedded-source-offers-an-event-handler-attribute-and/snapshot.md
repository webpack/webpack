## tokenizes: tokens

```
attr[8,15|17,33|16,17|33,34]" open[0,35|1,7] text[35,36] close[36,45|38,44] end=45
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,45] name="button" name[1,7] content[35,36] startTag[0,35] endTag[36,45]
        attributes: Attribute[8,34] name="onclick" value="  foo( 1 , 2 )  " name[8,15] value[17,33]
        childNodes: Text[35,36] value="x"
```

## parses: errors

```
warning[0,35]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<button onclick="  foo( 1 , 2 )  ">x</button>
```

## prints {"mode":"minify","renderEmbeddedSource":"as-written"}: code

```
<button onclick="  foo( 1 , 2 )  ">x</button>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<button onclick="  foo( 1 , 2 )  ">x</button>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
javascript/event-handler:"  foo( 1 , 2 )  "
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"javascript/event-handler":"foo(1,2)"}}}: code

```
<button onclick=foo(1,2)>x</button>
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"javascript/event-handler":"foo(1,2)"},"async":true}}: code

```
<button onclick=foo(1,2)>x</button>
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":"offers"}: code

```
<button onclick="  foo( 1 , 2 )  ">x</button>
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":"offers"}: offers

```
javascript/event-handler:"  foo( 1 , 2 )  "
```
