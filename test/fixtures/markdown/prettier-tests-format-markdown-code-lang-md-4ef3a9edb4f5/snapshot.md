## tokenizes: tokens

```
enter:code-fenced[0,38] enter:code-fenced-fence[0,6] enter:code-fenced-fence-sequence[0,3] exit:code-fenced-fence-sequence[0,3] enter:code-fenced-fence-info[3,5] exit:code-fenced-fence-info[3,5] exit:code-fenced-fence[0,6] enter:code-fenced-value[6,34] exit:code-fenced-value[6,34] enter:code-fenced-fence[34,38] enter:code-fenced-fence-sequence[34,37] exit:code-fenced-fence-sequence[34,37] exit:code-fenced-fence[34,38] exit:code-fenced[0,38] end=38
```

## parses: tree

```
Root[0,38]
  children: Code[0,38] name="js" value="console.log(\"hello world\");\n" lang[3,5]
```

## prints {"mode":"beautify"}: code

````
```js
console.log("hello world");
```
````

## prints {"mode":"copy"}: code

````
```js
console.log("hello world");
```

````
