## tokenizes: tokens

```
enter:code-fenced[0,63] enter:code-fenced-fence[0,11] enter:code-fenced-fence-sequence[0,10] exit:code-fenced-fence-sequence[0,10] exit:code-fenced-fence[0,11] enter:code-fenced-value[11,52] exit:code-fenced-value[11,52] enter:code-fenced-fence[52,63] enter:code-fenced-fence-sequence[52,62] exit:code-fenced-fence-sequence[52,62] exit:code-fenced-fence[52,63] exit:code-fenced[0,63] end=63
```

## parses: tree

````
Root[0,63]
  children: Code[0,63] value="\n```js\nconsole.log(\"hello world!\");\n```\n\n"
````

## prints {"mode":"beautify"}: code

`````
````

```js
console.log("hello world!");
```

````
`````

## prints {"mode":"copy"}: code

```````````
``````````

```js
console.log("hello world!");
```

``````````

```````````
