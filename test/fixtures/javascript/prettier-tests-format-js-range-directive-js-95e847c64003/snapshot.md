## tokenizes: tokens

```
string[0,5|1,4]="aaa" ;[5,6] string[7,12|8,11]="bbb" ;[12,13] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body[0]: ExpressionStatement[0,6] directive="aaa"
    expression: Literal[0,5] value="aaa" raw="'aaa'"
  body[1]: ExpressionStatement[7,13] directive="bbb"
    expression: Literal[7,12] value="bbb" raw="'bbb'"
```

## prints {"mode":"beautify"}: code

```
"aaa";
"bbb";
```

## prints {"mode":"minify"}: code

```
"aaa";"bbb";
```

## prints {"mode":"copy"}: code

```
'aaa';
'bbb';

```
