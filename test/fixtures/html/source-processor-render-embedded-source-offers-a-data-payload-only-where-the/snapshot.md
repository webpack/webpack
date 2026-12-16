## tokenizes: tokens

```
attr[3,8|10,35|9,10|35,36]' open[0,37|1,2] text[37,38] close[38,42|40,41] attr[47,51|53,78|52,53|78,79]' open[42,80|43,46] text[80,81] close[81,87|83,86] end=87
```

## parses: tree

```
Document[0,87]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,42] name="p" name[1,2] content[37,38] startTag[0,37] endTag[38,42]
        attributes: Attribute[3,36] name="title" value="data:application/json,{ }" name[3,8] value[10,35]
        childNodes: Text[37,38] value="a"
      childNodes[1]: Element[42,87] name="div" name[43,46] content[80,81] startTag[42,80] endTag[81,87]
        attributes: Attribute[47,79] name="href" value="data:application/json,{ }" name[47,51] value[53,78]
        childNodes: Text[80,81] value="b"
```

## parses: errors

```
warning[0,37]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p title="data:application/json,{ }">a</p><div href="data:application/json,{ }"
  >b</div
>
```

## prints {"mode":"minify"}: code

```
<p title='data:application/json,{ }'>a<div href='data:application/json,{ }'>b</div>
```

## prints {"mode":"minify","renderEmbeddedSource":"decline"}: code

```
<p title='data:application/json,{ }'>a<div href='data:application/json,{ }'>b</div>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<p title='data:application/json,{ }'>a<div href='data:application/json,{ }'>b</div>
```

## prints {"mode":"copy"}: code

```
<p title='data:application/json,{ }'>a</p><div href='data:application/json,{ }'>b</div>
```
