## tokenizes: tokens

```
name[0,9] ?[10,11] name[12,18] :[19,20] [[21,22] comment[29,45|31,45|29,31]// ][48,49] ;[49,50] name[52,61] ?[62,63] [[64,65] comment[72,88|74,88|72,74]// ][91,92] :[93,94] name[95,102] ;[102,103] name[105,114] ?[115,116] name[117,123] :[124,125] {[126,127] comment[134,150|136,150|134,136]// }[153,154] ;[154,155] name[157,166] ?[167,168] {[169,170] comment[175,191|177,191|175,177]// }[194,195] :[196,197] name[198,205] ;[205,206] name[208,217] ?[218,219] name[220,226] :[227,228] [[229,230] comment[237,253|239,253|237,239]// num[258,259] ,[259,260] ][263,264] ;[264,265] end=266
```

## parses: tree

```
Program[0,266] sourceType="module"
  body[0]: ExpressionStatement[0,50]
    expression: ConditionalExpression[0,49]
      test: Identifier[0,9] name="condition"
      consequent: Identifier[12,18] name="ifTrue"
      alternate: ArrayExpression[21,49]
  body[1]: ExpressionStatement[52,103]
    expression: ConditionalExpression[52,102]
      test: Identifier[52,61] name="condition"
      consequent: ArrayExpression[64,92]
      alternate: Identifier[95,102] name="ifFalse"
  body[2]: ExpressionStatement[105,155]
    expression: ConditionalExpression[105,154]
      test: Identifier[105,114] name="condition"
      consequent: Identifier[117,123] name="ifTrue"
      alternate: ObjectExpression[126,154]
  body[3]: ExpressionStatement[157,206]
    expression: ConditionalExpression[157,205]
      test: Identifier[157,166] name="condition"
      consequent: ObjectExpression[169,195]
      alternate: Identifier[198,205] name="ifFalse"
  body[4]: ExpressionStatement[208,265]
    expression: ConditionalExpression[208,264]
      test: Identifier[208,217] name="condition"
      consequent: Identifier[220,226] name="ifTrue"
      alternate: ArrayExpression[229,264]
        elements: Literal[258,259] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
condition ? ifTrue : [];

condition ? [] : ifFalse;

condition ? ifTrue : {};

condition ? {} : ifFalse;

condition ? ifTrue : [1];
```

## prints {"mode":"minify"}: code

```
condition?ifTrue:[];condition?[]:ifFalse;condition?ifTrue:{};condition?{}:ifFalse;condition?ifTrue:[1];
```

## prints {"mode":"copy"}: code

```
condition ? ifTrue
: [
      // Hello, world!
  ];

condition ? [
      // Hello, world!
  ]
: ifFalse;

condition ? ifTrue
: {
      // Hello, world!
  };

condition ? {
    // Hello, world!
  }
: ifFalse;

condition ? ifTrue
: [
      // Hello, world!
    1,
  ];

```
