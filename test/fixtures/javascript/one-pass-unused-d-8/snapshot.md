## tokenizes: tokens

```
([0,1] true[1,5] ?[6,7] {[8,9] }[9,10] :[11,12] [[13,14] ][14,15] )[15,16] .[16,17] name[17,20] =[21,22] num[23,24] ;[24,25] name[26,27] =[28,29] ([30,31] num[31,32] ?[33,34] {[35,36] }[36,37] :[38,39] [[40,41] ][41,42] )[42,43] .[43,44] name[44,47] ;[47,48] name[49,50] =[51,52] ([53,54] num[54,55] ?[56,57] function[58,66] ([67,68] )[68,69] {[70,71] return[72,78] this[79,83] ;[83,84] }[85,86] :[87,88] num[89,90] )[90,91] ([91,92] )[92,93] ;[93,94] name[95,96] ([96,97] ([97,98] )[98,99] =>[100,102] num[103,104] ?[105,106] {[107,108] }[108,109] :[110,111] num[112,113] )[113,114] ;[114,115] name[116,117] ([117,118] ([118,119] )[119,120] =>[121,123] ([124,125] num[125,126] ?[127,128] {[129,130] }[130,131] :[132,133] num[134,135] )[135,136] .[136,137] name[137,138] )[138,139] ;[139,140] name[141,142] =[143,144] num[145,146] ,[146,147] ([148,149] num[149,150] ?[151,152] {[153,154] }[154,155] :[156,157] [[158,159] ][159,160] )[160,161] .[161,162] name[162,165] =[166,167] num[168,169] ;[169,170] name[171,172] =[173,174] ([175,176] num[176,177] ?[178,179] class[180,185] {[186,187] }[187,188] :[189,190] num[191,192] )[192,193] .[193,194] name[194,195] ;[195,196] end=197
```

## parses: tree

```
Program[0,197] sourceType="module"
  body[0]: ExpressionStatement[0,25]
    expression: AssignmentExpression[0,24] operator="="
      left: MemberExpression[0,20]
        object: ConditionalExpression[1,15]
          test: Literal[1,5] value=true raw="true"
          consequent: ObjectExpression[8,10]
          alternate: ArrayExpression[13,15]
        property: Identifier[17,20] name="foo"
      right: Literal[23,24] value=2 raw="2"
  body[1]: ExpressionStatement[26,48]
    expression: AssignmentExpression[26,47] operator="="
      left: Identifier[26,27] name="x"
      right: MemberExpression[30,47]
        object: ConditionalExpression[31,42]
          test: Literal[31,32] value=1 raw="1"
          consequent: ObjectExpression[35,37]
          alternate: ArrayExpression[40,42]
        property: Identifier[44,47] name="foo"
  body[2]: ExpressionStatement[49,94]
    expression: AssignmentExpression[49,93] operator="="
      left: Identifier[49,50] name="v"
      right: CallExpression[53,93]
        callee: ConditionalExpression[54,90]
          test: Literal[54,55] value=1 raw="1"
          consequent: FunctionExpression[58,86]
            body: BlockStatement[70,86]
              body: ReturnStatement[72,84]
                argument: ThisExpression[79,83]
          alternate: Literal[89,90] value=0 raw="0"
  body[3]: ExpressionStatement[95,115]
    expression: CallExpression[95,114]
      callee: Identifier[95,96] name="f"
      arguments: ArrowFunctionExpression[97,113] expression
        body: ConditionalExpression[103,113]
          test: Literal[103,104] value=1 raw="1"
          consequent: ObjectExpression[107,109]
          alternate: Literal[112,113] value=1 raw="1"
  body[4]: ExpressionStatement[116,140]
    expression: CallExpression[116,139]
      callee: Identifier[116,117] name="f"
      arguments: ArrowFunctionExpression[118,138] expression
        body: MemberExpression[124,138]
          object: ConditionalExpression[125,135]
            test: Literal[125,126] value=1 raw="1"
            consequent: ObjectExpression[129,131]
            alternate: Literal[134,135] value=1 raw="1"
          property: Identifier[137,138] name="x"
  body[5]: ExpressionStatement[141,170]
    expression: SequenceExpression[141,169]
      expressions[0]: AssignmentExpression[141,146] operator="="
        left: Identifier[141,142] name="y"
        right: Literal[145,146] value=1 raw="1"
      expressions[1]: AssignmentExpression[148,169] operator="="
        left: MemberExpression[148,165]
          object: ConditionalExpression[149,160]
            test: Literal[149,150] value=1 raw="1"
            consequent: ObjectExpression[153,155]
            alternate: ArrayExpression[158,160]
          property: Identifier[162,165] name="foo"
        right: Literal[168,169] value=2 raw="2"
  body[6]: ExpressionStatement[171,196]
    expression: AssignmentExpression[171,195] operator="="
      left: Identifier[171,172] name="z"
      right: MemberExpression[175,195]
        object: ConditionalExpression[176,192]
          test: Literal[176,177] value=1 raw="1"
          consequent: ClassExpression[180,188]
            body: ClassBody[186,188]
          alternate: Literal[191,192] value=2 raw="2"
        property: Identifier[194,195] name="w"
```

## prints {"mode":"beautify"}: code

```
(true ? {} : []).foo = 2;
x = (1 ? {} : []).foo;
v =
  (
    1 ? function () {
      return this;
    } : 0
  )();
f(() => 1 ? {} : 1);
f(() => (1 ? {} : 1).x);
y = 1, (1 ? {} : []).foo = 2;
z = (1 ? class {} : 2).w;
```

## prints {"mode":"minify"}: code

```
(true?{}:[]).foo=2;x=(1?{}:[]).foo;v=(1?function(){return this}:0)();f(()=>1?{}:1);f(()=>(1?{}:1).x);y=1,(1?{}:[]).foo=2;z=(1?class{}:2).w;
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
({}).foo=2,x={}.foo,v=function(){return this}(),f(()=>({})),f(()=>(1?{}:1).x),y=1,{}.foo=2,z=class{}.w;
```

## prints {"mode":"copy"}: code

```
(true ? {} : []).foo = 2;
x = (1 ? {} : []).foo;
v = (1 ? function () { return this; } : 0)();
f(() => 1 ? {} : 1);
f(() => (1 ? {} : 1).x);
y = 1, (1 ? {} : []).foo = 2;
z = (1 ? class {} : 2).w;

```
