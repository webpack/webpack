## tokenizes: tokens

```
enter:code-fenced[0,17] enter:code-fenced-fence[0,6] enter:code-fenced-fence-sequence[0,3] exit:code-fenced-fence-sequence[0,3] enter:code-fenced-fence-info[3,5] exit:code-fenced-fence-info[3,5] exit:code-fenced-fence[0,6] enter:code-fenced-value[6,13] exit:code-fenced-value[6,13] enter:code-fenced-fence[13,17] enter:code-fenced-fence-sequence[13,16] exit:code-fenced-fence-sequence[13,16] exit:code-fenced-fence[13,17] exit:code-fenced[0,17] end=17
```

## parses: tree

```
Root[0,17]
  children: Code[0,17] name="js" value="1 +  2\n" lang[3,5]
```

## prints {"mode":"beautify"}: code

````
```js
1 +  2
```
````

## prints {"mode":"copy"}: code

````
```js
1 +  2
```

````
