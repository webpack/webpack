## tokenizes: tokens

```
enter:code-fenced[0,16] enter:code-fenced-fence[0,10] enter:code-fenced-fence-sequence[0,3] exit:code-fenced-fence-sequence[0,3] enter:code-fenced-fence-info[3,9] exit:code-fenced-fence-info[3,9] exit:code-fenced-fence[0,10] enter:code-fenced-value[10,12] exit:code-fenced-value[10,12] enter:code-fenced-fence[12,16] enter:code-fenced-fence-sequence[12,15] exit:code-fenced-fence-sequence[12,15] exit:code-fenced-fence[12,16] exit:code-fenced[0,16] enter:line-ending-blank[16,17] exit:line-ending-blank[16,17] enter:code-fenced[17,43] enter:code-fenced-fence[17,37] enter:code-fenced-fence-sequence[17,20] exit:code-fenced-fence-sequence[17,20] enter:code-fenced-fence-info[20,36] exit:code-fenced-fence-info[20,36] exit:code-fenced-fence[17,37] enter:code-fenced-value[37,39] exit:code-fenced-value[37,39] enter:code-fenced-fence[39,43] enter:code-fenced-fence-sequence[39,42] exit:code-fenced-fence-sequence[39,42] exit:code-fenced-fence[39,43] exit:code-fenced[17,43] enter:line-ending-blank[43,44] exit:line-ending-blank[43,44] enter:code-fenced[44,60] enter:code-fenced-fence[44,54] enter:code-fenced-fence-sequence[44,47] exit:code-fenced-fence-sequence[44,47] enter:code-fenced-fence-info[47,53] exit:code-fenced-fence-info[47,53] exit:code-fenced-fence[44,54] enter:code-fenced-value[54,56] exit:code-fenced-value[54,56] enter:code-fenced-fence[56,60] enter:code-fenced-fence-sequence[56,59] exit:code-fenced-fence-sequence[56,59] exit:code-fenced-fence[56,60] exit:code-fenced[44,60] enter:line-ending-blank[60,61] exit:line-ending-blank[60,61] enter:code-fenced[61,77] enter:code-fenced-fence[61,71] enter:code-fenced-fence-sequence[61,64] exit:code-fenced-fence-sequence[61,64] enter:code-fenced-fence-info[64,70] exit:code-fenced-fence-info[64,70] exit:code-fenced-fence[61,71] enter:code-fenced-value[71,73] exit:code-fenced-value[71,73] enter:code-fenced-fence[73,77] enter:code-fenced-fence-sequence[73,76] exit:code-fenced-fence-sequence[73,76] exit:code-fenced-fence[73,77] exit:code-fenced[61,77] enter:line-ending-blank[77,78] exit:line-ending-blank[77,78] enter:code-fenced[78,95] enter:code-fenced-fence[78,89] enter:code-fenced-fence-sequence[78,81] exit:code-fenced-fence-sequence[78,81] enter:code-fenced-fence-info[81,88] exit:code-fenced-fence-info[81,88] exit:code-fenced-fence[78,89] enter:code-fenced-value[89,91] exit:code-fenced-value[89,91] enter:code-fenced-fence[91,95] enter:code-fenced-fence-sequence[91,94] exit:code-fenced-fence-sequence[91,94] exit:code-fenced-fence[91,95] exit:code-fenced[78,95] enter:line-ending-blank[95,96] exit:line-ending-blank[95,96] enter:code-fenced[96,113] enter:code-fenced-fence[96,107] enter:code-fenced-fence-sequence[96,99] exit:code-fenced-fence-sequence[96,99] enter:code-fenced-fence-info[99,106] exit:code-fenced-fence-info[99,106] exit:code-fenced-fence[96,107] enter:code-fenced-value[107,109] exit:code-fenced-value[107,109] enter:code-fenced-fence[109,113] enter:code-fenced-fence-sequence[109,112] exit:code-fenced-fence-sequence[109,112] exit:code-fenced-fence[109,113] exit:code-fenced[96,113] enter:line-ending-blank[113,114] exit:line-ending-blank[113,114] enter:code-fenced[114,130] enter:code-fenced-fence[114,124] enter:code-fenced-fence-sequence[114,117] exit:code-fenced-fence-sequence[114,117] enter:code-fenced-fence-info[117,123] exit:code-fenced-fence-info[117,123] exit:code-fenced-fence[114,124] enter:code-fenced-value[124,126] exit:code-fenced-value[124,126] enter:code-fenced-fence[126,130] enter:code-fenced-fence-sequence[126,129] exit:code-fenced-fence-sequence[126,129] exit:code-fenced-fence[126,130] exit:code-fenced[114,130] end=130
```

## parses: tree

```
Root[0,130]
  children[0]: Code[0,16] name="js" value="x\n" lang[3,5] meta[6,9]
  children[1]: Code[17,43] name="ruby" value="y\n" lang[20,24] meta[25,36]
  children[2]: Code[44,60] name="js\u000b*a*" value="z\n" lang[47,53]
  children[3]: Code[61,77] name="js\f*a*" value="w\n" lang[64,70]
  children[4]: Code[78,95] name="\u000bgo" value="v\n" lang[81,84] meta[85,88]
  children[5]: Code[96,113] name="\fgo" value="u\n" lang[99,102] meta[103,106]
  children[6]: Code[114,130] name="js *a*" value="t\n" lang[117,123]
```

## prints {"mode":"beautify"}: code

````
```js *a*
x
```

```ruby startline=3
y
```

```js\u000b*a*
z
```

```js\f*a*
w
```

```\u000bgo *a*
v
```

```\fgo *a*
u
```

```js *a*
t
```
````

## prints {"mode":"copy"}: code

````
```js	*a*
x
```

~~~ruby	startline=3
y
~~~

```js\u000b*a*
z
```

```js\f*a*
w
```

```\u000bgo *a*
v
```

```\fgo *a*
u
```

```js *a*
t
```

````
