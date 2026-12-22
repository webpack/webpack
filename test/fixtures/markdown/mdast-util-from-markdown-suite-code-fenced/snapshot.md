## tokenizes: tokens

```
enter:code-fenced[0,20] enter:code-fenced-fence[0,4] enter:code-fenced-fence-sequence[0,3] exit:code-fenced-fence-sequence[0,3] exit:code-fenced-fence[0,4] enter:code-fenced-value[4,16] exit:code-fenced-value[4,16] enter:code-fenced-fence[16,20] enter:code-fenced-fence-sequence[16,19] exit:code-fenced-fence-sequence[16,19] exit:code-fenced-fence[16,20] exit:code-fenced[0,20] enter:line-ending-blank[20,21] exit:line-ending-blank[20,21] enter:code-fenced[21,59] enter:code-fenced-fence[21,27] enter:code-fenced-fence-sequence[21,24] exit:code-fenced-fence-sequence[21,24] enter:code-fenced-fence-info[24,26] exit:code-fenced-fence-info[24,26] exit:code-fenced-fence[21,27] enter:code-fenced-value[27,55] exit:code-fenced-value[27,55] enter:code-fenced-fence[55,59] enter:code-fenced-fence-sequence[55,58] exit:code-fenced-fence-sequence[55,58] exit:code-fenced-fence[55,59] exit:code-fenced[21,59] enter:line-ending-blank[59,60] exit:line-ending-blank[59,60] enter:code-fenced[60,99] enter:code-fenced-fence[60,73] enter:code-fenced-fence-sequence[60,63] exit:code-fenced-fence-sequence[60,63] enter:code-fenced-fence-info[63,72] exit:code-fenced-fence-info[63,72] exit:code-fenced-fence[60,73] enter:code-fenced-value[73,95] exit:code-fenced-value[73,95] enter:code-fenced-fence[95,99] enter:code-fenced-fence-sequence[95,98] exit:code-fenced-fence-sequence[95,98] exit:code-fenced-fence[95,99] exit:code-fenced[60,99] enter:line-ending-blank[99,100] exit:line-ending-blank[99,100] enter:code-fenced[100,132] enter:code-fenced-fence[100,104] enter:code-fenced-fence-sequence[100,103] exit:code-fenced-fence-sequence[100,103] exit:code-fenced-fence[100,104] enter:code-fenced-value[104,128] exit:code-fenced-value[104,128] enter:code-fenced-fence[128,132] enter:code-fenced-fence-sequence[128,131] exit:code-fenced-fence-sequence[128,131] exit:code-fenced-fence[128,132] exit:code-fenced[100,132] enter:line-ending-blank[132,133] exit:line-ending-blank[132,133] enter:paragraph[133,155] enter:chunk-text[133,154] enter:code-text[133,154] enter:code-text-sequence[133,136] exit:code-text-sequence[133,136] enter:code-text-data[136,151] exit:code-text-data[136,151] enter:code-text-sequence[151,154] exit:code-text-sequence[151,154] exit:code-text[133,154] exit:chunk-text[133,154] exit:paragraph[133,155] enter:line-ending-blank[155,156] exit:line-ending-blank[155,156] enter:code-fenced[156,182] enter:code-fenced-fence[156,174] enter:code-fenced-fence-sequence[156,159] exit:code-fenced-fence-sequence[156,159] enter:code-fenced-fence-info[159,173] exit:code-fenced-fence-info[159,173] exit:code-fenced-fence[156,174] enter:code-fenced-value[174,178] exit:code-fenced-value[174,178] enter:code-fenced-fence[178,182] enter:code-fenced-fence-sequence[178,181] exit:code-fenced-fence-sequence[178,181] exit:code-fenced-fence[178,182] exit:code-fenced[156,182] enter:line-ending-blank[182,183] exit:line-ending-blank[182,183] enter:code-fenced[183,196] enter:code-fenced-fence[183,187] enter:code-fenced-fence-sequence[183,186] exit:code-fenced-fence-sequence[183,186] exit:code-fenced-fence[183,187] enter:code-fenced-value[187,192] exit:code-fenced-value[187,192] enter:code-fenced-fence[192,196] enter:code-fenced-fence-sequence[192,195] exit:code-fenced-fence-sequence[192,195] exit:code-fenced-fence[192,196] exit:code-fenced[183,196] enter:line-ending-blank[196,197] exit:line-ending-blank[196,197] enter:code-fenced[197,210] enter:code-fenced-fence[197,201] enter:code-fenced-fence-sequence[197,200] exit:code-fenced-fence-sequence[197,200] exit:code-fenced-fence[197,201] enter:code-fenced-value[201,206] exit:code-fenced-value[201,206] enter:code-fenced-fence[206,210] enter:code-fenced-fence-sequence[206,209] exit:code-fenced-fence-sequence[206,209] exit:code-fenced-fence[206,210] exit:code-fenced[197,210] end=210
```

## parses: tree

```
Root[0,210]
  children[0]: Code[0,20] value="fenced code\n"
  children[1]: Code[21,59] name="js" value="fenced code with a language\n" lang[24,26]
  children[2]: Code[60,99] name="js" value="fenced code with meta\n" lang[63,65] meta[66,72]
  children[3]: Code[100,132] value="fenced code with tildes\n"
  children[4]: Paragraph[133,155]
    children: InlineCode[133,154] value="not fenced code"
  children[5]: Code[156,182] name="fenced" value="asd\n" lang[159,165] meta[166,173]
  children[6]: Code[183,196] value="\nasd\n"
  children[7]: Code[197,210] value="asd\n\n"
```

## prints {"mode":"beautify"}: code

````
```
fenced code
```

```js
fenced code with a language
```

```js line=1
fenced code with meta
```

```
fenced code with tildes
```

`not fenced code`

```fenced code~~~
asd
```

```

asd
```

```
asd

```
````

## prints {"mode":"copy"}: code

````
```
fenced code
```

```js
fenced code with a language
```

```js line=1
fenced code with meta
```

~~~
fenced code with tildes
~~~

```not fenced code```

~~~fenced code~~~
asd
~~~

```

asd
```

```
asd

```

````
