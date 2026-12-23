## tokenizes: tokens

```
enter:code-fenced[0,15] enter:code-fenced-fence[0,5] enter:code-fenced-fence-sequence[0,3] exit:code-fenced-fence-sequence[0,3] enter:code-fenced-fence-info[3,4] exit:code-fenced-fence-info[3,4] exit:code-fenced-fence[0,5] enter:code-fenced-value[5,11] exit:code-fenced-value[5,11] enter:code-fenced-fence[11,15] enter:code-fenced-fence-sequence[11,14] exit:code-fenced-fence-sequence[11,14] exit:code-fenced-fence[11,15] exit:code-fenced[0,15] enter:line-ending-blank[15,16] exit:line-ending-blank[15,16] enter:line-ending-blank[16,17] exit:line-ending-blank[16,17] end=17
```

## parses: tree

```
Root[0,17]
  children: Code[0,15] name="x" value="\n\ny\n\n\n" lang[3,4]
```

## prints {"mode":"beautify"}: code

````
```x


y


```
````

## prints {"mode":"copy"}: code

````
```x


y


```



````
