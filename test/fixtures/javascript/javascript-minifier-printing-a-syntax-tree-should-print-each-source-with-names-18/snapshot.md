## tokenizes: tokens

```
name[0,5] :[5,6] for[7,10] ([10,11] ;[11,12] ;[12,13] )[13,14] {[15,16] continue[17,25] name[26,31] ;[31,32] break[33,38] name[39,44] }[45,46] name[47,50] :[50,51] ;[52,53] do[54,56] name[57,58] ([58,59] )[59,60] ;[60,61] while[62,67] ([68,69] name[69,70] )[70,71] ;[71,72] with[73,77] ([78,79] name[79,80] )[80,81] name[82,83] ;[83,84] end=84
```

## parses: tree

```
Program[0,84] sourceType="script"
  body[0]: LabeledStatement[0,46]
    label: Identifier[0,5] name="label"
    body: ForStatement[7,46]
      body: BlockStatement[15,46]
        body[0]: ContinueStatement[17,32]
          label: Identifier[26,31] name="label"
        body[1]: BreakStatement[33,44]
          label: Identifier[39,44] name="label"
  body[1]: LabeledStatement[47,53]
    label: Identifier[47,50] name="lbl"
    body: EmptyStatement[52,53]
  body[2]: DoWhileStatement[54,72]
    body: ExpressionStatement[57,61]
      expression: CallExpression[57,60]
        callee: Identifier[57,58] name="x"
    test: Identifier[69,70] name="y"
  body[3]: WithStatement[73,84]
    object: Identifier[79,80] name="o"
    body: ExpressionStatement[82,84]
      expression: Identifier[82,83] name="p"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (1:73)
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
for(;;);do{x()}while(y);with(o)p;
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
for(;;);do{x()}while(y);with(o)p;
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
for(;;);do{x()}while(y);with(o)p;
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
for(;;);do{x()}while(y)
with(o)p

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
for(;;);do{x()}while(y);with(o)p;
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
for(;;);do{x()}while(y);with(o)p;
```
