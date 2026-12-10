## tokenizes: tokens

```
([0,1] name[1,4] )[4,5] [[5,6] num[6,7] ][7,8] =[9,10] num[11,12] ;[12,13] for[14,17] ([18,19] ([19,20] name[20,23] )[23,24] .[24,25] name[25,26] name[27,29] name[30,31] )[31,32] ;[32,33] for[34,37] ([38,39] ([39,40] name[40,45] )[45,46] name[47,49] name[50,51] )[51,52] ;[52,53] end=53
```

## parses: tree

```
Program[0,53] sourceType="script"
  body[0]: ExpressionStatement[0,13]
    expression: AssignmentExpression[0,12] operator="="
      left: MemberExpression[0,8] computed
        object: Identifier[1,4] name="let"
        property: Literal[6,7] value=0 raw="0"
      right: Literal[11,12] value=1 raw="1"
  body[1]: ForOfStatement[14,33]
    left: MemberExpression[19,26]
      object: Identifier[20,23] name="let"
      property: Identifier[25,26] name="x"
    right: Identifier[30,31] name="y"
    body: EmptyStatement[32,33]
  body[2]: ForOfStatement[34,53]
    left: Identifier[40,45] name="async"
    right: Identifier[50,51] name="x"
    body: EmptyStatement[52,53]
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'let' is reserved (1:1)
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
(let)[0]=1;for((let).x of y);for((async)of x);
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
(let)[0]=1;for((let).x of y);for((async)of x);
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
(let)[0]=1;for((let).x of y);for((async)of x);
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
(let)[0]=1
for((let).x of y);for((async)of x);
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
(let)[0]=1;for((let).x of y);for((async)of x);
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
(let)[0]=1;for((let).x of y);for((async)of x);
```
