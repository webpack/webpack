## tokenizes: tokens

```
switch[0,6] ([7,8] name[8,9] )[9,10] {[11,12] case[13,17] num[18,19] :[19,20] name[21,22] ([22,23] )[23,24] ;[24,25] default[26,33] :[33,34] name[35,36] ([36,37] )[37,38] }[39,40] switch[41,47] ([48,49] name[49,50] )[50,51] {[52,53] }[53,54] try[55,58] {[59,60] name[61,62] }[63,64] catch[65,70] {[71,72] name[73,74] }[75,76] finally[77,84] {[85,86] name[87,88] }[89,90] end=90
```

## parses: tree

```
Program[0,90] sourceType="module"
  body[0]: SwitchStatement[0,40]
    discriminant: Identifier[8,9] name="a"
    cases[0]: SwitchCase[13,25]
      test: Literal[18,19] value=1 raw="1"
      consequent: ExpressionStatement[21,25]
        expression: CallExpression[21,24]
          callee: Identifier[21,22] name="b"
    cases[1]: SwitchCase[26,38]
      consequent: ExpressionStatement[35,38]
        expression: CallExpression[35,38]
          callee: Identifier[35,36] name="c"
  body[1]: SwitchStatement[41,54]
    discriminant: Identifier[49,50] name="x"
  body[2]: TryStatement[55,90]
    block: BlockStatement[59,64]
      body: ExpressionStatement[61,62]
        expression: Identifier[61,62] name="a"
    handler: CatchClause[65,76]
      body: BlockStatement[71,76]
        body: ExpressionStatement[73,74]
          expression: Identifier[73,74] name="b"
    finalizer: BlockStatement[85,90]
      body: ExpressionStatement[87,88]
        expression: Identifier[87,88] name="c"
```

## prints {"mode":"beautify"}: code

```
switch (a) {
  case 1:
    b();
  default:
    c();
}
switch (x) {}
try {
  a;
} catch {
  b;
} finally {
  c;
}
```

## prints {"mode":"minify"}: code

```
switch(a){case 1:b();default:c()}switch(x){}try{a}catch{b}finally{c}
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
a===1&&b(),c(),x;try{a}catch{b}finally{c}
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
a===1&&b(),c(),x;try{a}catch{b}finally{c}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
a===1&&b(),c(),x;try{a}catch{b}finally{c}
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
a===1&&b(),c(),x
try{a}catch{b}finally{c}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
a===1&&b(),c(),x;try{a}catch{b}finally{c}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
a===1&&b(),c(),x;try{a}catch{b}finally{c}
```

## prints {"mode":"copy"}: code

```
switch (a) { case 1: b(); default: c() } switch (x) {} try { a } catch { b } finally { c }
```
