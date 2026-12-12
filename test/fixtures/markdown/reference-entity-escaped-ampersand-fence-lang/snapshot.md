## tokenizes: tokens

```
enter:code-fenced[0,18] enter:code-fenced-fence[0,12] enter:code-fenced-fence-sequence[0,3] exit:code-fenced-fence-sequence[0,3] enter:code-fenced-fence-info[3,11] exit:code-fenced-fence-info[3,11] exit:code-fenced-fence[0,12] enter:code-fenced-value[12,14] exit:code-fenced-value[12,14] enter:code-fenced-fence[14,18] enter:code-fenced-fence-sequence[14,17] exit:code-fenced-fence-sequence[14,17] exit:code-fenced-fence[14,18] exit:code-fenced[0,18] end=18
```

## parses: tree

```
Root[0,18]
  children: Code[0,18] name="a&amp;b" value="x\n" lang[3,11]
```

## prints {"mode":"beautify"}: code

````
```a&amp;amp;b
x
```
````

## prints {"mode":"copy"}: code

```
~~~a\&amp;b
x
~~~

```
