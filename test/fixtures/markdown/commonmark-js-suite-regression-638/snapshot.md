## tokenizes: tokens

```
enter:code-fenced[0,15] enter:code-fenced-fence[0,11] enter:code-fenced-fence-sequence[0,3] exit:code-fenced-fence-sequence[0,3] enter:code-fenced-fence-info[3,10] exit:code-fenced-fence-info[3,10] exit:code-fenced-fence[0,11] enter:code-fenced-fence[11,15] enter:code-fenced-fence-sequence[11,14] exit:code-fenced-fence-sequence[11,14] exit:code-fenced-fence[11,15] exit:code-fenced[0,15] enter:code-fenced[15,31] enter:code-fenced-fence[15,27] enter:code-fenced-fence-sequence[15,18] exit:code-fenced-fence-sequence[15,18] enter:code-fenced-fence-info[18,26] exit:code-fenced-fence-info[18,26] exit:code-fenced-fence[15,27] enter:code-fenced-fence[27,31] enter:code-fenced-fence-sequence[27,30] exit:code-fenced-fence-sequence[27,30] exit:code-fenced-fence[27,31] exit:code-fenced[15,31] enter:code-fenced[31,42] enter:code-fenced-fence[31,38] enter:code-fenced-fence-sequence[31,34] exit:code-fenced-fence-sequence[31,34] enter:code-fenced-fence-info[34,37] exit:code-fenced-fence-info[34,37] exit:code-fenced-fence[31,38] enter:code-fenced-fence[38,42] enter:code-fenced-fence-sequence[38,41] exit:code-fenced-fence-sequence[38,41] exit:code-fenced-fence[38,42] exit:code-fenced[31,42] enter:code-fenced[42,57] enter:code-fenced-fence[42,53] enter:code-fenced-fence-sequence[42,45] exit:code-fenced-fence-sequence[42,45] enter:code-fenced-fence-info[45,52] exit:code-fenced-fence-info[45,52] exit:code-fenced-fence[42,53] enter:code-fenced-fence[53,57] enter:code-fenced-fence-sequence[53,56] exit:code-fenced-fence-sequence[53,56] exit:code-fenced-fence[53,57] exit:code-fenced[42,57] enter:code-fenced[57,73] enter:code-fenced-fence[57,69] enter:code-fenced-fence-sequence[57,60] exit:code-fenced-fence-sequence[57,60] enter:code-fenced-fence-info[60,68] exit:code-fenced-fence-info[60,68] exit:code-fenced-fence[57,69] enter:code-fenced-fence[69,73] enter:code-fenced-fence-sequence[69,72] exit:code-fenced-fence-sequence[69,72] exit:code-fenced-fence[69,73] exit:code-fenced[57,73] enter:code-fenced[73,84] enter:code-fenced-fence[73,80] enter:code-fenced-fence-sequence[73,76] exit:code-fenced-fence-sequence[73,76] enter:code-fenced-fence-info[76,79] exit:code-fenced-fence-info[76,79] exit:code-fenced-fence[73,80] enter:code-fenced-fence[80,84] enter:code-fenced-fence-sequence[80,83] exit:code-fenced-fence-sequence[80,83] exit:code-fenced-fence[80,84] exit:code-fenced[73,84] enter:code-fenced[84,100] enter:code-fenced-fence[84,96] enter:code-fenced-fence-sequence[84,87] exit:code-fenced-fence-sequence[84,87] enter:code-fenced-fence-info[87,95] exit:code-fenced-fence-info[87,95] exit:code-fenced-fence[84,96] enter:code-fenced-fence[96,100] enter:code-fenced-fence-sequence[96,99] exit:code-fenced-fence-sequence[96,99] exit:code-fenced-fence[96,100] exit:code-fenced[84,100] enter:code-fenced[100,117] enter:code-fenced-fence[100,113] enter:code-fenced-fence-sequence[100,103] exit:code-fenced-fence-sequence[100,103] enter:code-fenced-fence-info[103,112] exit:code-fenced-fence-info[103,112] exit:code-fenced-fence[100,113] enter:code-fenced-fence[113,117] enter:code-fenced-fence-sequence[113,116] exit:code-fenced-fence-sequence[113,116] exit:code-fenced-fence[113,117] exit:code-fenced[100,117] enter:code-fenced[117,129] enter:code-fenced-fence[117,125] enter:code-fenced-fence-sequence[117,120] exit:code-fenced-fence-sequence[117,120] enter:code-fenced-fence-info[120,124] exit:code-fenced-fence-info[120,124] exit:code-fenced-fence[117,125] enter:code-fenced-fence[125,129] enter:code-fenced-fence-sequence[125,128] exit:code-fenced-fence-sequence[125,128] exit:code-fenced-fence[125,129] exit:code-fenced[117,129] end=129
```

## parses: tree

```
Root[0,129]
  children[0]: Code[0,15] name="\tjs" lang[3,10]
  children[1]: Code[15,31] name=" js" lang[18,26]
  children[2]: Code[31,42] name="js" lang[35,37]
  children[3]: Code[42,57] name="js\t" lang[45,52]
  children[4]: Code[57,73] name="js " lang[60,68]
  children[5]: Code[73,84] name="js" lang[76,78]
  children[6]: Code[84,100] name="js\ta" lang[87,95]
  children[7]: Code[100,117] name="js a" lang[103,112]
  children[8]: Code[117,129] name="js" lang[120,122] meta[123,124]
```

## prints {"mode":"beautify"}: code

````
```&#9;js
```

```&#32;js
```

```js
```

```js&#9;
```

```js&#32;
```

```js
```

```js&#9;a
```

```js&#32;a
```

```js a
```
````

## prints {"mode":"copy"}: code

````
```&#x9;js
```
```&#x20;js
```
``` js
```
```js&#x9;
```
```js&#x20;
```
```js 
```
```js&#x9;a
```
```js&#x20;a
```
```js a
```

````
