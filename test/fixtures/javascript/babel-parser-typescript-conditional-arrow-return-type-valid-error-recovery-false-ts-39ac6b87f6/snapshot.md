## tokenizes: tokens

```
comment[0,80|2,80|0,2]// name[81,82] ?[83,84] ([85,86] name[86,87] ,[87,88] name[89,90] )[90,91] :[92,93] name[94,95] =>[96,98] name[99,100] ;[100,101] name[102,103] ?[104,105] name[106,111] ([111,112] name[112,113] ,[113,114] name[115,116] )[116,117] :[118,119] name[120,121] =>[122,124] {[125,126] }[126,127] ;[127,128] name[129,130] ?[131,132] ([133,134] name[134,135] ?[136,137] name[138,143] ([143,144] name[144,145] ,[145,146] name[147,148] )[148,149] :[150,151] name[152,153] =>[154,156] name[157,158] )[158,159] :[160,161] name[162,163] ;[163,164] name[165,166] ?[167,168] {[169,170] name[171,172] :[172,173] name[174,175] ?[176,177] ([178,179] name[179,180] ,[180,181] name[182,183] )[183,184] :[185,186] name[187,188] =>[189,191] name[192,193] }[194,195] :[196,197] name[198,199] ;[199,200] end=201
```

## parses: tree

```
Program[0,201] sourceType="module"
  body[0]: ExpressionStatement[81,101]
    expression: ConditionalExpression[81,100]
      test: Identifier[81,82] name="a"
      consequent: SequenceExpression[86,90]
        expressions[0]: Identifier[86,87] name="x"
        expressions[1]: Identifier[89,90] name="x"
      alternate: ArrowFunctionExpression[94,100] expression
        params: Identifier[94,95] name="c"
        body: Identifier[99,100] name="d"
  body[1]: ExpressionStatement[102,128]
    expression: ConditionalExpression[102,127]
      test: Identifier[102,103] name="a"
      consequent: CallExpression[106,117]
        callee: Identifier[106,111] name="async"
        arguments[0]: Identifier[112,113] name="x"
        arguments[1]: Identifier[115,116] name="x"
      alternate: ArrowFunctionExpression[120,127]
        params: Identifier[120,121] name="c"
        body: BlockStatement[125,127]
  body[2]: ExpressionStatement[129,164]
    expression: ConditionalExpression[129,163]
      test: Identifier[129,130] name="a"
      consequent: ConditionalExpression[134,158]
        test: Identifier[134,135] name="b"
        consequent: CallExpression[138,149]
          callee: Identifier[138,143] name="async"
          arguments[0]: Identifier[144,145] name="x"
          arguments[1]: Identifier[147,148] name="x"
        alternate: ArrowFunctionExpression[152,158] expression
          params: Identifier[152,153] name="c"
          body: Identifier[157,158] name="d"
      alternate: Identifier[162,163] name="e"
  body[3]: ExpressionStatement[165,200]
    expression: ConditionalExpression[165,199]
      test: Identifier[165,166] name="o"
      consequent: ObjectExpression[169,195]
        properties: Property[171,193] kind="init"
          key: Identifier[171,172] name="y"
          value: ConditionalExpression[174,193]
            test: Identifier[174,175] name="a"
            consequent: SequenceExpression[179,183]
              expressions[0]: Identifier[179,180] name="x"
              expressions[1]: Identifier[182,183] name="x"
            alternate: ArrowFunctionExpression[187,193] expression
              params: Identifier[187,188] name="c"
              body: Identifier[192,193] name="d"
      alternate: Identifier[198,199] name="e"
```

## prints {"mode":"beautify"}: code

```
a ? (x, x) : (c) => d;
a ? async(x, x) : (c) => {};
a ? b ? async(x, x) : (c) => d : e;
o ? { y: a ? (x, x) : (c) => d } : e;
```

## prints {"mode":"minify"}: code

```
a?(x,x):c=>d;a?async(x,x):c=>{};a?b?async(x,x):c=>d:e;o?{y:a?(x,x):c=>d}:e;
```

## prints {"mode":"copy"}: code

```
// Not followed by `:`, so these are not arrow functions with invalid parameters
a ? (x, x) : c => d;
a ? async(x, x) : c => {};
a ? (b ? async(x, x) : c => d) : e;
o ? { y: a ? (x, x) : c => d } : e;

```
