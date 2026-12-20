## tokenizes: tokens

```
for[0,3] ([4,5] function[5,13] ([14,15] )[15,16] {[17,18] }[18,19] ;[19,20] num[21,22] ;[22,23] )[23,24] ;[24,25] for[26,29] ([30,31] name[31,32] ([32,33] )[33,34] ;[34,35] num[36,37] ;[37,38] )[38,39] name[40,41] ([41,42] )[42,43] ;[43,44] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body[0]: ForStatement[0,25]
    init: FunctionExpression[5,19]
      body: BlockStatement[17,19]
    test: Literal[21,22] value=0 raw="0"
    body: EmptyStatement[24,25]
  body[1]: ForStatement[26,44]
    init: CallExpression[31,34]
      callee: Identifier[31,32] name="a"
    test: Literal[36,37] value=0 raw="0"
    body: ExpressionStatement[40,44]
      expression: CallExpression[40,43]
        callee: Identifier[40,41] name="x"
```

## prints {"mode":"beautify"}: code

```
for (function () {}; 0;) ;
for (a(); 0;) x();
```

## prints {"mode":"minify"}: code

```
for(function(){};0;);for(a();0;)x();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
a();
```

## prints {"mode":"copy"}: code

```
for (function () {}; 0;); for (a(); 0;) x();

```
