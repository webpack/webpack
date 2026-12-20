## tokenizes: tokens

```
attr[3,4|5,15] open[0,16|1,2] end=16
```

## parses: tree

```
Document[0,16]
  childNodes: Element[0,16] name="a" name[1,2] content[16,16] startTag[0,16]
    attributes: Attribute[3,15] name="b" value="c\"d'e[f?g/" name[3,4] value[5,15]
```

## prints {"mode":"beautify"}: code

```
<a b=c"d'e[f?g/></a>
```

## prints {"mode":"minify"}: code

```
<a b="c&quot;d'e[f?g/"/>
```

## prints {"mode":"copy"}: code

```
<a	b=c"d'e[f?g/>
```
