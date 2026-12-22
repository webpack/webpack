## tokenizes: tokens

```
enter:setext-heading[0,19] enter:chunk-text[0,11] enter:data[0,11] exit:data[0,11] exit:chunk-text[0,11] enter:setext-heading-line[12,19] exit:setext-heading-line[12,19] exit:setext-heading[0,19] enter:line-ending-blank[19,20] exit:line-ending-blank[19,20] enter:paragraph[20,40] enter:chunk-text[20,39] enter:data[20,39] exit:data[20,39] exit:chunk-text[20,39] exit:paragraph[20,40] enter:line-ending-blank[40,41] exit:line-ending-blank[40,41] enter:paragraph[41,117] enter:chunk-text[41,116] enter:data[41,116] exit:data[41,116] exit:chunk-text[41,116] exit:paragraph[41,117] end=117
```

## parses: tree

```
Root[0,117]
  children[0]: Heading[0,19] value=1 setext
    children: Text[0,11] value="[linkme-3]:"
  children[1]: Definition[20,40] name="linkme-4" value="linkme-4" url[36,39]
  children[2]: Paragraph[41,117]
    children: Text[41,116] value="Setext heading can interrupt link def if it has three spaces, but not four."
```

## prints {"mode":"beautify"}: code

```
[linkme-3]:
===

[linkme-4]: ===

Setext heading can interrupt link def if it has three spaces, but not four.
```

## prints {"mode":"copy"}: code

```
[linkme-3]:
   ===

[linkme-4]:
    ===

Setext heading can interrupt link def if it has three spaces, but not four.

```
