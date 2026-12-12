## tokenizes: tokens

```
name[0,1] :[2,3] {[4,5] name[6,7] :[8,9] num[10,11] }[12,13] regexp[13,16|14,15]=/2/ ;[16,17] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body[0]: LabeledStatement[0,13]
    label: Identifier[0,1] name="a"
    body: BlockStatement[4,13]
      body: LabeledStatement[6,11]
        label: Identifier[6,7] name="b"
        body: ExpressionStatement[10,11]
          expression: Literal[10,11] value=1 raw="1"
  body[1]: ExpressionStatement[13,17]
    expression: Literal[13,16] raw="/2/"
```

## prints {"mode":"beautify"}: code

```
a: {
  b: 1;
}
/2/;
```

## prints {"mode":"minify"}: code

```
a:{b:1}/2/;
```

## prints {"mode":"copy"}: code

```
a : { b : 1 }/2/;

```
