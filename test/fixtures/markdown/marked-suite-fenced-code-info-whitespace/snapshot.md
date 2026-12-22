## tokenizes: tokens

```
enter:code-fenced[0,19] enter:code-fenced-fence[0,13] enter:code-fenced-fence-sequence[0,3] exit:code-fenced-fence-sequence[0,3] enter:code-fenced-fence-info[3,12] exit:code-fenced-fence-info[3,12] exit:code-fenced-fence[0,13] enter:code-fenced-value[13,15] exit:code-fenced-value[13,15] enter:code-fenced-fence[15,19] enter:code-fenced-fence-sequence[15,18] exit:code-fenced-fence-sequence[15,18] exit:code-fenced-fence[15,19] exit:code-fenced[0,19] enter:line-ending-blank[19,20] exit:line-ending-blank[19,20] enter:code-fenced[20,37] enter:code-fenced-fence[20,31] enter:code-fenced-fence-sequence[20,23] exit:code-fenced-fence-sequence[20,23] enter:code-fenced-fence-info[23,30] exit:code-fenced-fence-info[23,30] exit:code-fenced-fence[20,31] enter:code-fenced-value[31,33] exit:code-fenced-value[31,33] enter:code-fenced-fence[33,37] enter:code-fenced-fence-sequence[33,36] exit:code-fenced-fence-sequence[33,36] exit:code-fenced-fence[33,37] exit:code-fenced[20,37] enter:line-ending-blank[37,38] exit:line-ending-blank[37,38] enter:code-fenced[38,57] enter:code-fenced-fence[38,51] enter:code-fenced-fence-sequence[38,41] exit:code-fenced-fence-sequence[38,41] enter:code-fenced-fence-info[41,50] exit:code-fenced-fence-info[41,50] exit:code-fenced-fence[38,51] enter:code-fenced-value[51,53] exit:code-fenced-value[51,53] enter:code-fenced-fence[53,57] enter:code-fenced-fence-sequence[53,56] exit:code-fenced-fence-sequence[53,56] exit:code-fenced-fence[53,57] exit:code-fenced[38,57] end=57
```

## parses: tree

```
Root[0,57]
  children[0]: Code[0,19] name=" js meta " value="x\n" lang[3,12]
  children[1]: Code[20,37] name="js" value="x\n" lang[23,25] meta[26,30]
  children[2]: Code[38,57] name="js*" value="x\n" lang[41,45] meta[46,50]
```

## prints {"mode":"beautify"}: code

````
``` js meta 
x
```

```js meta
x
```

```js* meta
x
```
````

## prints {"mode":"copy"}: code

````
``` js meta 
x
```

```js	meta
x
```

~~~js\* meta
x
~~~

````
