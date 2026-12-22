## tokenizes: tokens

```
attr[5,8|10,16|9,10|16,17]" attr[18,21|23,194|22,23|194,195]" open[0,196|1,4] text[196,197] attr[202,205|207,211|206,207|211,212]" attr[213,216|218,413|217,218|413,414]" open[197,415|198,201] text[415,416] attr[421,424|426,429|425,426|429,430]" attr[431,434|436,483|435,436|483,484]" open[416,485|417,420] text[485,486] end=486
```

## parses: tree

```
Document[0,486]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,196] name="img" selfClosing name[1,4] content[196,196] startTag[0,196]
        attributes[0]: Attribute[5,17] name="alt" value="target" name[5,8] value[10,16]
        attributes[1]: Attribute[18,195] name="src" value="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'>  <!-- view -->  <view id='a' viewBox='0 0 10 10'/>  <path id='long' d='M0 0h1'/>  <use href='%23long'/></svg>#a" name[18,21] value[23,194]
      childNodes[1]: Text[196,197] value="\n"
      childNodes[2]: Element[197,415] name="img" selfClosing name[198,201] content[415,415] startTag[197,415]
        attributes[0]: Attribute[202,212] name="alt" value="view" name[202,205] value[207,211]
        attributes[1]: Attribute[213,414] name="src" value="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'>  <!-- view -->  <view id='a' viewBox='0 0 10 10'/>  <path id='long' d='M0 0h1'/>  <use href='%23long'/></svg>#svgView(viewBox(0,0,1,1))" name[213,216] value[218,413]
      childNodes[3]: Text[415,416] value="\n"
      childNodes[4]: Element[416,485] name="img" selfClosing name[417,420] content[485,485] startTag[416,485]
        attributes[0]: Attribute[421,430] name="alt" value="cut" name[421,424] value[426,429]
        attributes[1]: Attribute[431,484] name="src" value="data:image/svg+xml,%3Csvg%20fill=%22#f00%22/%3E" name[431,434] value[436,483]
      childNodes[5]: Text[485,486] value="\n"
```

## parses: errors

```
warning[0,196]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<img
  alt="target"
  src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'>  <!-- view -->  <view id='a' viewBox='0 0 10 10'/>  <path id='long' d='M0 0h1'/>  <use href='%23long'/></svg>#a"
/>
<img
  alt="view"
  src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'>  <!-- view -->  <view id='a' viewBox='0 0 10 10'/>  <path id='long' d='M0 0h1'/>  <use href='%23long'/></svg>#svgView(viewBox(0,0,1,1))"
/>
<img alt="cut" src="data:image/svg+xml,%3Csvg%20fill=%22#f00%22/%3E" />

```

## prints {"mode":"minify"}: code

```
<img alt=target src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'>  <!-- view -->  <view id='a' viewBox='0 0 10 10'/>  <path id='long' d='M0 0h1'/>  <use href='%23long'/></svg>#a">
<img alt=view src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'>  <!-- view -->  <view id='a' viewBox='0 0 10 10'/>  <path id='long' d='M0 0h1'/>  <use href='%23long'/></svg>#svgView(viewBox(0,0,1,1))">
<img alt=cut src="data:image/svg+xml,%3Csvg%20fill=%22#f00%22/%3E">

```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"builtin","options":{"svg":{"cleanupIds":true}}}}: code

```
<img alt=target src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'>    <view id='a' viewBox='0 0 10 10'/>  <path id='long' d='M0 0h1'/>  <use href='%23long'/></svg>#a">
<img alt=view src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'>    <view viewBox='0 0 10 10'/>  <path id='a' d='M0 0h1'/>  <use href='%23a'/></svg>#svgView(viewBox(0,0,1,1))">
<img alt=cut src="data:image/svg+xml,%3Csvg%20fill=%22#f00%22/%3E">

```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":{"name":"builtin","options":{"svg":{"cleanupIds":true}},"async":true}}: code

```
<img alt=target src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'>    <view id='a' viewBox='0 0 10 10'/>  <path id='long' d='M0 0h1'/>  <use href='%23long'/></svg>#a">
<img alt=view src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'>    <view viewBox='0 0 10 10'/>  <path id='a' d='M0 0h1'/>  <use href='%23a'/></svg>#svgView(viewBox(0,0,1,1))">
<img alt=cut src="data:image/svg+xml,%3Csvg%20fill=%22#f00%22/%3E">

```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<img alt=target src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'>  <!-- view -->  <view id='a' viewBox='0 0 10 10'/>  <path id='long' d='M0 0h1'/>  <use href='%23long'/></svg>#a">
<img alt=view src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'>  <!-- view -->  <view id='a' viewBox='0 0 10 10'/>  <path id='long' d='M0 0h1'/>  <use href='%23long'/></svg>#svgView(viewBox(0,0,1,1))">
<img alt=cut src="data:image/svg+xml,%3Csvg%20fill=%22#f00%22/%3E">

```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
svg:"<svg xmlns='http://www.w3.org/2000/svg'>  <!-- view -->  <view id='a' viewBox='0 0 10 10'/>  <path id='long' d='M0 0h1'/>  <use href='#long'/></svg>" svg:"<svg xmlns='http://www.w3.org/2000/svg'>  <!-- view -->  <view id='a' viewBox='0 0 10 10'/>  <path id='long' d='M0 0h1'/>  <use href='#long'/></svg>"
```

## prints {"mode":"copy"}: code

```
<img alt="target" src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'>  <!-- view -->  <view id='a' viewBox='0 0 10 10'/>  <path id='long' d='M0 0h1'/>  <use href='%23long'/></svg>#a">
<img alt="view" src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'>  <!-- view -->  <view id='a' viewBox='0 0 10 10'/>  <path id='long' d='M0 0h1'/>  <use href='%23long'/></svg>#svgView(viewBox(0,0,1,1))">
<img alt="cut" src="data:image/svg+xml,%3Csvg%20fill=%22#f00%22/%3E">

```
