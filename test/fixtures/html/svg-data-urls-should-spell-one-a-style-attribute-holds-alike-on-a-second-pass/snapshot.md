## tokenizes: tokens

```
attr[3,8|10,126|9,10|126,127]" open[0,128|1,2] text[128,129] close[129,133|131,132] end=133
```

## parses: tree

```
Document[0,133]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,133] name="p" name[1,2] content[128,129] startTag[0,128] endTag[129,133]
        attributes: Attribute[3,127] name="style" value="background : url('data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22>  <rect   class=%22b%22/>  </svg>')" name[3,8] value[10,126]
        childNodes: Text[128,129] value="x"
```

## parses: errors

```
warning[0,128]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p
  style="background : url('data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22>  <rect   class=%22b%22/>  </svg>')"
  >x</p
>
```

## prints {"mode":"minify"}: code

```
<p style="background : url('data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22>  <rect   class=%22b%22/>  </svg>')">x
```

## prints {"print":"htmlMinify","svg":true}: code

```
<p style="background:url('data:image/svg+xml,<svg xmlns=\'http://www.w3.org/2000/svg\'>  <rect class=\'b\'/>  </svg>')">x
```

## prints {"mode":"copy"}: code

```
<p style="background : url('data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22>  <rect   class=%22b%22/>  </svg>')">x</p>
```
