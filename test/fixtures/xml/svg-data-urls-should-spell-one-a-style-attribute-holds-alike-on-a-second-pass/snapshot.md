## tokenizes: tokens

```
attr[3,8|10,126|9,10|126,127]" open[0,128|1,2] text[128,129] close[129,133|131,132] end=133
```

## parses: tree

```
Document[0,133]
  childNodes: Element[0,133] name="p" name[1,2] content[128,129] startTag[0,128] endTag[129,133]
    attributes: Attribute[3,127] name="style" value="background : url('data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22>  <rect   class=%22b%22/>  </svg>')" name[3,8] value[10,126]
    childNodes: Text[128,129] value="x"
```

## prints {"mode":"beautify"}: code

```
<p
  style="background : url('data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22>  <rect   class=%22b%22/>  </svg>')"
>x</p>
```

## prints {"mode":"minify"}: code

```
<p style="background : url('data:image/svg+xml,&lt;svg xmlns=%22http://www.w3.org/2000/svg%22>  &lt;rect   class=%22b%22/>  &lt;/svg>')">x</p>
```

## prints {"mode":"copy"}: code

```
<p style="background : url('data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22>  <rect   class=%22b%22/>  </svg>')">x</p>
```
