## tokenizes: tokens

```
name[0,5] :[5,6] function[7,15] name[16,17] ([17,18] )[18,19] {[20,21] }[21,22] if[23,25] ([26,27] name[27,28] )[28,29] function[30,38] name[39,40] ([40,41] )[41,42] {[43,44] }[44,45] name[46,47] :[47,48] name[49,50] :[50,51] name[52,53] :[53,54] ;[55,56] end=56
```

## parses: tree

```
Program[0,56] sourceType="script"
  body[0]: LabeledStatement[0,22]
    label: Identifier[0,5] name="label"
    body: FunctionDeclaration[7,22]
      id: Identifier[16,17] name="f"
      body: BlockStatement[20,22]
  body[1]: IfStatement[23,45]
    test: Identifier[27,28] name="a"
    consequent: FunctionDeclaration[30,45]
      id: Identifier[39,40] name="g"
      body: BlockStatement[43,45]
  body[2]: LabeledStatement[46,56]
    label: Identifier[46,47] name="a"
    body: LabeledStatement[49,56]
      label: Identifier[49,50] name="b"
      body: LabeledStatement[52,56]
        label: Identifier[52,53] name="c"
        body: EmptyStatement[55,56]
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:7)
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
f:function f(){}if(a)function g(){}
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
f:function f(){}if(a)function g(){}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
label:function f(){}if(a)function g(){}
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
f:function f(){}if(a)function g(){}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
f:function f(){}if(a)function g(){}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
f:function f(){}if(a)function g(){}
```
