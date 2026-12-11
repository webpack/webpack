## tokenizes: tokens

```
attr[8,12|14,24|13,14|24,25]" attr[26,38|40,45|39,40|45,46]" attr[47,56|58,64|57,58|64,65]" open[0,66|1,7] text[66,195] close[195,204|197,203] text[204,206] attr[214,218|220,228|219,220|228,229]" attr[230,242|244,249|243,244|249,250]" attr[251,260|262,268|261,262|268,269]" open[206,270|207,213] text[270,399] close[399,408|401,407] text[408,410] attr[418,422|424,434|423,424|434,435]" open[410,436|411,417] text[436,455] close[455,464|457,463] text[464,465] end=465
```

## parses: tree

```
Document[0,465]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,204] name="script" name[1,7] content[66,195] startTag[0,66] endTag[195,204]
        attributes[0]: Attribute[8,25] name="type" value="text/babel" name[8,12] value[14,24]
        attributes[1]: Attribute[26,46] name="data-presets" value="react" name[26,38] value[40,45]
        attributes[2]: Attribute[47,65] name="data-type" value="module" name[47,56] value[58,64]
        childNodes: Text[66,195] value="\nimport { h, \n         render } from 'https://unpkg.com/preact?module';\nrender(\n<h1>Hello World!</h1>,\n         document.body\n);\n"
      childNodes[1]: Text[204,206] value="\n\n"
      childNodes[2]: Element[206,408] name="script" name[207,213] content[270,399] startTag[206,270] endTag[399,408]
        attributes[0]: Attribute[214,229] name="type" value="text/jsx" name[214,218] value[220,228]
        attributes[1]: Attribute[230,250] name="data-presets" value="react" name[230,242] value[244,249]
        attributes[2]: Attribute[251,269] name="data-type" value="module" name[251,260] value[262,268]
        childNodes: Text[270,399] value="\nimport { h, \n         render } from 'https://unpkg.com/preact?module';\nrender(\n<h1>Hello World!</h1>,\n         document.body\n);\n"
      childNodes[3]: Text[408,410] value="\n\n"
      childNodes[4]: Element[410,464] name="script" name[411,417] content[436,455] startTag[410,436] endTag[455,464]
        attributes: Attribute[418,435] name="type" value="text/babel" name[418,422] value[424,434]
        childNodes: Text[436,455] value="\n<!--\nalert(1)\n-->\n"
      childNodes[5]: Text[464,465] value="\n"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,66]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script type="text/babel" data-presets="react" data-type="module">
import { h, 
         render } from 'https://unpkg.com/preact?module';
render(
<h1>Hello World!</h1>,
         document.body
);
</script>

<script type="text/jsx" data-presets="react" data-type="module">
import { h, 
         render } from 'https://unpkg.com/preact?module';
render(
<h1>Hello World!</h1>,
         document.body
);
</script>

<script type="text/babel">
<!--
alert(1)
-->
</script>

```

## prints {"mode":"minify"}: code

```
<script type=text/babel data-presets=react data-type=module>
import { h, 
         render } from 'https://unpkg.com/preact?module';
render(
<h1>Hello World!</h1>,
         document.body
);
</script><script type=text/jsx data-presets=react data-type=module>
import { h, 
         render } from 'https://unpkg.com/preact?module';
render(
<h1>Hello World!</h1>,
         document.body
);
</script><script type=text/babel>
<!--
alert(1)
-->
</script>
```
