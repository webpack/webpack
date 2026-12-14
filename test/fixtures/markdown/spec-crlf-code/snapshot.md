## tokenizes: tokens

```
enter:code-indented[0,15] exit:code-indented[0,15] enter:line-ending-blank[15,17] exit:line-ending-blank[15,17] enter:code-fenced[17,32] enter:code-fenced-fence[17,24] enter:code-fenced-fence-sequence[17,20] exit:code-fenced-fence-sequence[17,20] enter:code-fenced-fence-info[20,22] exit:code-fenced-fence-info[20,22] exit:code-fenced-fence[17,24] enter:code-fenced-value[24,27] exit:code-fenced-value[24,27] enter:code-fenced-fence[27,32] enter:code-fenced-fence-sequence[27,30] exit:code-fenced-fence-sequence[27,30] exit:code-fenced-fence[27,32] exit:code-fenced[17,32] end=32
```

## parses: tree

```
Root[0,32]
  children[0]: Code[0,15] value="foo\tbaz\t\tbim\r\n" indented
  children[1]: Code[17,32] name="js" value="x\r\n" lang[20,22]
```

## prints {"mode":"beautify"}: code

````
"    foo\tbaz\t\tbim\r\n\n```js\nx\r\n```"
````

## prints {"mode":"copy"}: code

````
"\tfoo\tbaz\t\tbim\r\n\r\n```js\r\nx\r\n```\r\n"
````
