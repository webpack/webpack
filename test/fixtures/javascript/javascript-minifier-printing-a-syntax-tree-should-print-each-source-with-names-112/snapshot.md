## tokenizes: tokens

```
([0,1] name[1,4] )[4,5] [[5,6] num[6,7] ][7,8] =[9,10] num[11,12] ;[12,13] for[14,17] ([18,19] ([19,20] name[20,23] )[23,24] .[24,25] name[25,26] name[27,29] name[30,31] )[31,32] ;[32,33] for[34,37] ([38,39] ([39,40] name[40,45] )[45,46] name[47,49] name[50,51] )[51,52] ;[52,53] for[54,57] ([58,59] name[59,62] .[62,63] name[63,64] in[65,67] name[68,69] )[69,70] ;[70,71] ([72,73] name[73,76] [[76,77] num[77,78] ][78,79] )[79,80] ;[80,81] name[82,85] =[86,87] num[88,89] ;[89,90] for[91,94] ([95,96] ([96,97] name[97,100] )[100,101] [[101,102] num[102,103] ][103,104] in[105,107] name[108,109] )[109,110] ;[110,111] for[112,115] ([116,117] ([117,118] name[118,121] )[121,122] [[122,123] num[123,124] ][124,125] ;[125,126] ;[126,127] )[127,128] ;[128,129] name[130,133] .[133,134] name[134,135] ;[135,136] ([137,138] name[138,141] )[141,142] ?.[142,144] [[144,145] num[145,146] ][146,147] ;[147,148] name[149,154] .[154,155] name[155,156] ;[156,157] for[158,161] ([162,163] ([163,164] name[164,169] )[169,170] .[170,171] name[171,172] name[173,175] name[176,177] )[177,178] ;[178,179] end=179
```

## parses: tree

```
Program[0,179] sourceType="script"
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
  body[3]: ForInStatement[54,71]
    left: MemberExpression[59,64]
      object: Identifier[59,62] name="let"
      property: Identifier[63,64] name="x"
    right: Identifier[68,69] name="y"
    body: EmptyStatement[70,71]
  body[4]: ExpressionStatement[72,81]
    expression: MemberExpression[73,79] computed
      object: Identifier[73,76] name="let"
      property: Literal[77,78] value=0 raw="0"
  body[5]: ExpressionStatement[82,90]
    expression: AssignmentExpression[82,89] operator="="
      left: Identifier[82,85] name="let"
      right: Literal[88,89] value=1 raw="1"
  body[6]: ForInStatement[91,111]
    left: MemberExpression[96,104] computed
      object: Identifier[97,100] name="let"
      property: Literal[102,103] value=0 raw="0"
    right: Identifier[108,109] name="y"
    body: EmptyStatement[110,111]
  body[7]: ForStatement[112,129]
    init: MemberExpression[117,125] computed
      object: Identifier[118,121] name="let"
      property: Literal[123,124] value=0 raw="0"
    body: EmptyStatement[128,129]
  body[8]: ExpressionStatement[130,136]
    expression: MemberExpression[130,135]
      object: Identifier[130,133] name="let"
      property: Identifier[134,135] name="a"
  body[9]: ExpressionStatement[137,148]
    expression: ChainExpression[137,147]
      expression: MemberExpression[137,147] computed optional
        object: Identifier[138,141] name="let"
        property: Literal[145,146] value=0 raw="0"
  body[10]: ExpressionStatement[149,157]
    expression: MemberExpression[149,156]
      object: Identifier[149,154] name="async"
      property: Identifier[155,156] name="x"
  body[11]: ForOfStatement[158,179]
    left: MemberExpression[163,172]
      object: Identifier[164,169] name="async"
      property: Identifier[171,172] name="x"
    right: Identifier[176,177] name="y"
    body: EmptyStatement[178,179]
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'let' is reserved (1:1)
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
(let)[0]=1;for((let).x of y);for((async)of x);for(let.x in y);(let)[0];let=1;for((let)[0]in y);for((let)[0];;);let.a,let?.[0],async.x;for(async.x of y);
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
(let)[0]=1;for((let).x of y);for((async)of x);for(let.x in y);(let)[0];let=1;for((let)[0]in y);for((let)[0];;);let.a,let?.[0],async.x;for(async.x of y);
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
(let)[0]=1;for((let).x of y);for((async)of x);for(let.x in y);(let)[0];let=1;for((let)[0]in y);for((let)[0];;);let.a,let?.[0],async.x;for(async.x of y);
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
(let)[0]=1
for((let).x of y);for((async)of x);for(let.x in y);(let)[0]
let=1
for((let)[0]in y);for((let)[0];;);let.a,let?.[0],async.x
for(async.x of y);
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
(let)[0]=1;for((let).x of y);for((async)of x);for(let.x in y);(let)[0];let=1;for((let)[0]in y);for((let)[0];;);let.a,let?.[0],async.x;for(async.x of y);
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
(let)[0]=1;for((let).x of y);for((async)of x);for(let.x in y);(let)[0];let=1;for((let)[0]in y);for((let)[0];;);let.a,let?.[0],async.x;for(async.x of y);
```
