## tokenizes: tokens

```
open[0,6|1,5] close[6,13|8,12] text[13,14] attr[22,25|27,37|26,27|37,38]" attr[41,45|47,101|46,47|101,102]" open[14,105|15,19|103,104]/ text[105,106] open[106,113|107,112] text[113,154] close[154,162|156,161] text[162,163] attr[171,175|177,183|176,177|183,184]" attr[185,188|190,200|189,190|200,201]" open[163,202|164,170] close[202,211|204,210] text[211,212] comment[212,236|216,233|212,216]<!-- text[236,237] attr[248,255|257,262|256,257|262,263]" open[237,264|238,247] open[264,275|265,274] text[275,598] end=598
```

## parses: tree

````
Document[0,598]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,6] name="head" name[1,5] content[6,6] startTag[0,6]
      childNodes[0]: Element[14,105] name="link" selfClosing name[15,19] content[105,105] startTag[14,105]
        attributes[0]: Attribute[22,38] name="rel" value="stylesheet" name[22,25] value[27,37]
        attributes[1]: Attribute[41,102] name="href" value="https://cdn.jsdelivr.net/npm/water.css@2/out/water.css" name[41,45] value[47,101]
      childNodes[1]: Element[106,162] name="style" name[107,112] content[113,154] startTag[106,113] endTag[154,162]
        childNodes: Text[113,154] value="marked-md:not(:defined) { display: none }"
      childNodes[2]: Element[163,211] name="script" name[164,170] content[202,202] startTag[163,202] endTag[202,211]
        attributes[0]: Attribute[171,184] name="type" value="module" name[171,175] value[177,183]
        attributes[1]: Attribute[185,201] name="src" value="../auto.js" name[185,188] value[190,200]
    childNodes[1]: Text[13,212] value="\n\n\n\n"
    childNodes[2]: Comment[212,236] value=" prettier-ignore "
    childNodes[3]: Text[236,237] value="\n"
    childNodes[4]: Element[0,0] name="body"
      childNodes: Element[237,598] name="marked-md" name[238,247] content[264,598] startTag[237,264]
        attributes: Attribute[248,263] name="display" value="block" name[248,255] value[257,262]
        childNodes: Element[264,598] name="plaintext" name[265,274] content[275,598] startTag[264,275]
          childNodes: Text[275,598] value="\n# Hello world!\n\n```html\n<p>Look at these <span id=\"html\">HTML tags</span></p>\n<div class=\"box\">They aren't being <code>interpreted</code> as actual HTML</div>\n```\n\nBut this HTML is <mark>actually parsed</mark> just like **normal**.\n\n> <em>Markdown</em> lets you include <strong>arbitrary</strong> <abbr>HTML</abbr> in it.\n"
````

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[14,105]:unexpected-start-tag-out-of-my-head warning[106,113]:unexpected-start-tag-out-of-my-head warning[163,202]:unexpected-start-tag-out-of-my-head warning[598,598]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

````
<head
  ><link
    rel="stylesheet"
    href="https://cdn.jsdelivr.net/npm/water.css@2/out/water.css"
  /><style>marked-md:not(:defined) { display: none }</style
  ><script type="module" src="../auto.js"></script></head
>



<!-- prettier-ignore -->
<marked-md display="block"><plaintext>
# Hello world!

```html
<p>Look at these <span id="html">HTML tags</span></p>
<div class="box">They aren't being <code>interpreted</code> as actual HTML</div>
```

But this HTML is <mark>actually parsed</mark> just like **normal**.

> <em>Markdown</em> lets you include <strong>arbitrary</strong> <abbr>HTML</abbr> in it.

````

## prints {"mode":"minify"}: code

````
<head><link rel=stylesheet href=https://cdn.jsdelivr.net/npm/water.css@2/out/water.css><style>marked-md:not(:defined) { display: none }</style><script type=module src=../auto.js></script></head><marked-md display=block><plaintext>
# Hello world!

```html
<p>Look at these <span id="html">HTML tags</span></p>
<div class="box">They aren't being <code>interpreted</code> as actual HTML</div>
```

But this HTML is <mark>actually parsed</mark> just like **normal**.

> <em>Markdown</em> lets you include <strong>arbitrary</strong> <abbr>HTML</abbr> in it.

````

## prints {"mode":"copy"}: code

````
<head></head>
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/npm/water.css@2/out/water.css"
/>
<style>marked-md:not(:defined) { display: none }</style>
<script type="module" src="../auto.js"></script>
<!-- prettier-ignore -->
<marked-md display="block"><plaintext>
# Hello world!

```html
<p>Look at these <span id="html">HTML tags</span></p>
<div class="box">They aren't being <code>interpreted</code> as actual HTML</div>
```

But this HTML is <mark>actually parsed</mark> just like **normal**.

> <em>Markdown</em> lets you include <strong>arbitrary</strong> <abbr>HTML</abbr> in it.

````
