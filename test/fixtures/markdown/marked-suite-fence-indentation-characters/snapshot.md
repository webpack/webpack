## tokenizes: tokens

```
enter:code-fenced[0,46] enter:code-fenced-fence[0,6] enter:code-fenced-fence-sequence[2,5] exit:code-fenced-fence-sequence[2,5] exit:code-fenced-fence[0,6] enter:code-fenced-value[6,40] exit:code-fenced-value[6,40] enter:code-fenced-fence[40,46] enter:code-fenced-fence-sequence[42,45] exit:code-fenced-fence-sequence[42,45] exit:code-fenced-fence[40,46] exit:code-fenced[0,46] enter:line-ending-blank[46,47] exit:line-ending-blank[46,47] enter:code-fenced[47,90] enter:code-fenced-fence[47,53] enter:code-fenced-fence-sequence[49,52] exit:code-fenced-fence-sequence[49,52] exit:code-fenced-fence[47,53] enter:code-fenced-value[53,84] exit:code-fenced-value[53,84] enter:code-fenced-fence[84,90] enter:code-fenced-fence-sequence[86,89] exit:code-fenced-fence-sequence[86,89] exit:code-fenced-fence[84,90] exit:code-fenced[47,90] enter:line-ending-blank[90,91] exit:line-ending-blank[90,91] enter:code-fenced[91,139] enter:code-fenced-fence[91,98] enter:code-fenced-fence-sequence[93,97] exit:code-fenced-fence-sequence[93,97] exit:code-fenced-fence[91,98] enter:code-fenced-value[98,132] exit:code-fenced-value[98,132] enter:code-fenced-fence[132,139] enter:code-fenced-fence-sequence[134,138] exit:code-fenced-fence-sequence[134,138] exit:code-fenced-fence[132,139] exit:code-fenced[91,139] enter:line-ending-blank[139,140] exit:line-ending-blank[139,140] enter:code-fenced[140,185] enter:code-fenced-fence[140,147] enter:code-fenced-fence-sequence[142,146] exit:code-fenced-fence-sequence[142,146] exit:code-fenced-fence[140,147] enter:code-fenced-value[147,178] exit:code-fenced-value[147,178] enter:code-fenced-fence[178,185] enter:code-fenced-fence-sequence[180,184] exit:code-fenced-fence-sequence[180,184] exit:code-fenced-fence[178,185] exit:code-fenced[140,185] enter:line-ending-blank[185,186] exit:line-ending-blank[185,186] enter:block-quote[186,207] enter:block-quote-prefix[186,188] exit:block-quote-prefix[186,188] enter:chunk-text[188,193] enter:data[188,193] exit:data[188,193] exit:chunk-text[188,193] enter:block-quote-prefix[194,196] exit:block-quote-prefix[194,196] enter:chunk-text[196,198] enter:data[196,198] exit:data[196,198] exit:chunk-text[196,198] enter:block-quote-prefix[199,201] exit:block-quote-prefix[199,201] enter:chunk-text[201,206] enter:data[201,206] exit:data[201,206] exit:chunk-text[201,206] exit:block-quote[186,207] enter:line-ending-blank[207,208] exit:line-ending-blank[207,208] enter:code-fenced[208,238] enter:code-fenced-fence[208,219] enter:code-fenced-fence-sequence[211,215] exit:code-fenced-fence-sequence[211,215] enter:code-fenced-fence-info[215,218] exit:code-fenced-fence-info[215,218] exit:code-fenced-fence[208,219] enter:code-fenced-value[219,238] exit:code-fenced-value[219,238] exit:code-fenced[208,238] error[208,238]:unclosed-code-fence end=238
```

## parses: tree

```
Root[0,238]
  children[0]: Code[0,46] value="print(1)\nprint(2)\n  print(3)\n"
  children[1]: Code[47,90] value=" literal\n literal\nx\tkept\n  x\n"
  children[2]: Code[91,139] value="print(1)\nprint(2)\n  print(3)\n"
  children[3]: Code[140,185] value=" literal\n literal\nx\tkept\n  x\n"
  children[4]: Blockquote[186,207]
    children: Code[188,207] value="x\n"
  children[5]: Code[208,238] name="txt" value="unclosed\nless\n" lang[215,218]
```

## prints {"mode":"beautify"}: code

````
```
print(1)
print(2)
  print(3)
```

```
 literal
 literal
x	kept
  x
```

```
print(1)
print(2)
  print(3)
```

```
 literal
 literal
x	kept
  x
```

> ```
> x
> ```

```txt
unclosed
less
```
````

## prints {"mode":"copy"}: code

`````
  ~~~
  print(1)
 print(2)
    print(3)
  ~~~

  ~~~
 literal
  literal
  x	kept
	x
  ~~~

  ````
  print(1)
 print(2)
    print(3)
  ````

  ````
 literal
  literal
  x	kept
	x
  ````

>   ```
> 	x
>   ```

   ~~~~txt
   unclosed
  less

`````
