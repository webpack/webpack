## tokenizes: tokens

```
enter:code-indented[0,16] exit:code-indented[0,16] enter:line-ending-blank[16,17] exit:line-ending-blank[16,17] enter:paragraph[17,21] enter:chunk-text[17,20] enter:data[17,20] exit:data[17,20] exit:chunk-text[17,20] exit:paragraph[17,21] enter:line-ending-blank[21,22] exit:line-ending-blank[21,22] enter:code-indented[22,49] exit:code-indented[22,49] enter:line-ending-blank[49,50] exit:line-ending-blank[49,50] enter:paragraph[50,54] enter:chunk-text[50,53] enter:data[50,53] exit:data[50,53] exit:chunk-text[50,53] exit:paragraph[50,54] enter:line-ending-blank[54,55] exit:line-ending-blank[54,55] enter:code-indented[55,65] exit:code-indented[55,65] enter:line-ending-blank[65,66] exit:line-ending-blank[65,66] enter:paragraph[66,70] enter:chunk-text[66,69] enter:data[66,69] exit:data[66,69] exit:chunk-text[66,69] exit:paragraph[66,70] enter:line-ending-blank[70,71] exit:line-ending-blank[70,71] enter:code-indented[71,87] exit:code-indented[71,87] enter:line-ending-blank[87,88] exit:line-ending-blank[87,88] enter:paragraph[88,92] enter:chunk-text[88,91] enter:data[88,91] exit:data[88,91] exit:chunk-text[88,91] exit:paragraph[88,92] enter:line-ending-blank[92,93] exit:line-ending-blank[92,93] enter:code-indented[93,110] exit:code-indented[93,110] end=110
```

## parses: tree

```
Root[0,110]
  children[0]: Code[0,16] value="foo\tbaz\t\tbim\n" indented
  children[1]: Paragraph[17,21]
    children: Text[17,20] value="sep"
  children[2]: Code[22,49] value="three spaces and a tab\n" indented
  children[3]: Paragraph[50,54]
    children: Text[50,53] value="sep"
  children[4]: Code[55,65] value="lone tab\n" indented
  children[5]: Paragraph[66,70]
    children: Text[66,69] value="sep"
  children[6]: Code[71,87] value="four spaces\n" indented
  children[7]: Paragraph[88,92]
    children: Text[88,91] value="sep"
  children[8]: Code[93,110] value=" five spaces\n" indented
```

## prints {"mode":"beautify"}: code

```
    foo	baz		bim

sep

    three spaces and a tab

sep

    lone tab

sep

    four spaces

sep

     five spaces
```

## prints {"mode":"copy"}: code

```
  	foo	baz		bim

sep

   	three spaces and a tab

sep

	lone tab

sep

    four spaces

sep

     five spaces

```
