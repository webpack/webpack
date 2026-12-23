## tokenizes: tokens

```
enter:paragraph[0,39] enter:chunk-text[0,38] enter:data[0,17] exit:data[0,17] enter:data[17,35] exit:data[17,35] enter:data[35,38] exit:data[35,38] exit:chunk-text[0,38] exit:paragraph[0,39] enter:line-ending-blank[39,40] exit:line-ending-blank[39,40] enter:paragraph[40,167] enter:chunk-text[40,166] enter:data[40,59] exit:data[40,59] enter:data[59,77] exit:data[59,77] enter:data[77,128] exit:data[77,128] enter:data[128,146] exit:data[128,146] enter:data[146,166] exit:data[146,166] exit:chunk-text[40,166] exit:paragraph[40,167] enter:line-ending-blank[167,168] exit:line-ending-blank[167,168] enter:paragraph[168,219] enter:chunk-text[168,218] enter:data[168,218] exit:data[168,218] exit:chunk-text[168,218] exit:paragraph[168,219] end=219
```

## parses: tree

```
Root[0,219]
  children[0]: Paragraph[0,39]
    children[0]: Text[0,17] value="Here's a link to "
    children[1]: LinkReference[17,37] name="freedom planet 2" value="Freedom Planet 2"
      children: Text[18,34] value="Freedom Planet 2"
    children[2]: Text[37,38] value="."
  children[1]: Paragraph[40,167]
    children[0]: Text[40,59] value="| Here's a link to "
    children[1]: LinkReference[59,79] name="freedom planet 2" value="Freedom Planet 2"
      children: Text[60,76] value="Freedom Planet 2"
    children[2]: Text[79,100] value=" in a table header. |"
    children[3]: Text[100,101] value="\n"
    children[4]: Text[101,108] value="| --- |"
    children[5]: Text[108,109] value="\n"
    children[6]: Text[109,128] value="| Here's a link to "
    children[7]: LinkReference[128,148] name="freedom planet 2" value="Freedom Planet 2"
      children: Text[129,145] value="Freedom Planet 2"
    children[8]: Text[148,166] value=" in a table row. |"
  children[2]: Definition[168,219] name="freedom planet 2" value="Freedom Planet 2" url[188,218]
```

## prints {"mode":"beautify"}: code

```
Here's a link to [Freedom Planet 2][].

| Here's a link to [Freedom Planet 2][] in a table header. |
| --- |
| Here's a link to [Freedom Planet 2][] in a table row. |

[Freedom Planet 2]: http://www.freedomplanet2.com/
```

## prints {"mode":"copy"}: code

```
Here's a link to [Freedom Planet 2][].

| Here's a link to [Freedom Planet 2][] in a table header. |
| --- |
| Here's a link to [Freedom Planet 2][] in a table row. |

[Freedom Planet 2]: http://www.freedomplanet2.com/

```
