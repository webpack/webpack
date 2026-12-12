## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] string[6,9|7,8]="a" :[9,10] name[11,12] ,[12,13] string[14,17|15,16]="b" :[17,18] name[19,20] =[21,22] num[23,24] ,[24,25] name[26,27] :[27,28] name[29,30] ,[30,31] string[32,37|33,36]="d e" :[37,38] name[39,40] }[41,42] ;[42,43] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body: ExpressionStatement[0,43]
    expression: AssignmentExpression[0,42] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,42]
        properties[0]: Property[6,12] kind="init"
          key: Literal[6,9] value="a" raw="'a'"
          value: Identifier[11,12] name="a"
        properties[1]: Property[14,24] kind="init"
          key: Literal[14,17] value="b" raw="'b'"
          value: AssignmentExpression[19,24] operator="="
            left: Identifier[19,20] name="b"
            right: Literal[23,24] value=1 raw="1"
        properties[2]: Property[26,30] kind="init"
          key: Identifier[26,27] name="c"
          value: Identifier[29,30] name="c"
        properties[3]: Property[32,40] kind="init"
          key: Literal[32,37] value="d e" raw="'d e'"
          value: Identifier[39,40] name="d"
```

## prints {"mode":"beautify"}: code

```
x = { a: a, b: b = 1, c: c, "d e": d };
```

## prints {"mode":"minify"}: code

```
x={a:a,b:b=1,c:c,"d e":d};
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
x={'a':a,'b':b=1,c,'d e':d};
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
x={a:a,b:b=1,c:c,"d e":d}

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
x={a,b:b=1,c,"d e":d};
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
x={a,b:b=1,c,"d e":d};
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
x={a:a,b:b=1,c:c,"d e":d};
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
x={a:a,b:b=1,c:c,"d e":d};
```

## prints {"mode":"copy"}: code

```
x = { 'a': a, 'b': b = 1, c: c, 'd e': d };
```
