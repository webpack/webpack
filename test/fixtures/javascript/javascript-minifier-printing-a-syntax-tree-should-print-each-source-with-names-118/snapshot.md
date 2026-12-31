## tokenizes: tokens

```
do[0,2] {[3,4] name[5,6] }[7,8] while[9,14] ([15,16] name[16,17] )[17,18] ;[18,19] switch[20,26] ([27,28] name[28,29] )[29,30] {[31,32] case[33,37] num[38,39] :[39,40] ;[41,42] }[43,44] ([45,46] name[46,47] ??[48,50] name[51,52] )[52,53] ||[54,56] name[57,58] ;[58,59] name[60,61] &&[62,64] ([65,66] name[66,67] ??[68,70] name[71,72] )[72,73] ;[73,74] ([75,76] name[76,77] ??[78,80] name[81,82] )[82,83] &&[84,86] name[87,88] ;[88,89] end=89
```

## parses: tree

```
Program[0,89] sourceType="module"
  body[0]: DoWhileStatement[0,19]
    body: BlockStatement[3,8]
      body: ExpressionStatement[5,6]
        expression: Identifier[5,6] name="a"
    test: Identifier[16,17] name="b"
  body[1]: SwitchStatement[20,44]
    discriminant: Identifier[28,29] name="a"
    cases: SwitchCase[33,42]
      test: Literal[38,39] value=1 raw="1"
      consequent: EmptyStatement[41,42]
  body[2]: ExpressionStatement[45,59]
    expression: LogicalExpression[45,58] operator="||"
      left: LogicalExpression[46,52] operator="??"
        left: Identifier[46,47] name="a"
        right: Identifier[51,52] name="b"
      right: Identifier[57,58] name="c"
  body[3]: ExpressionStatement[60,74]
    expression: LogicalExpression[60,73] operator="&&"
      left: Identifier[60,61] name="a"
      right: LogicalExpression[66,72] operator="??"
        left: Identifier[66,67] name="b"
        right: Identifier[71,72] name="c"
  body[4]: ExpressionStatement[75,89]
    expression: LogicalExpression[75,88] operator="&&"
      left: LogicalExpression[76,82] operator="??"
        left: Identifier[76,77] name="a"
        right: Identifier[81,82] name="b"
      right: Identifier[87,88] name="c"
```

## prints {"mode":"beautify"}: code

```
do {
  a;
} while (b);
switch (a) {
  case 1:
    ;
}
(a ?? b) || c;
a && (b ?? c);
(a ?? b) && c;
```

## prints {"mode":"minify"}: code

```
do{a}while(b);switch(a){case 1:;}(a??b)||c;a&&(b??c);(a??b)&&c;
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
do{a}while(b);a,(a??b)||c,a&&(b??c),(a??b)&&c;
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
do{a}while(b);a,(a??b)||c,a&&(b??c),(a??b)&&c;
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
do{a}while(b);a,(a??b)||c,a&&(b??c),(a??b)&&c;
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
do{a}while(b)
a,(a??b)||c,a&&(b??c),(a??b)&&c

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
do{a}while(b);a,(a??b)||c,a&&(b??c),(a??b)&&c;
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
do{a}while(b);a,(a??b)||c,a&&(b??c),(a??b)&&c;
```

## prints {"mode":"copy"}: code

```
do { a } while (b); switch (a) { case 1: ; } (a ?? b) || c; a && (b ?? c); (a ?? b) && c;
```
