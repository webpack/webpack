## tokenizes: tokens

```
function[0,8] *[8,9] name[10,11] ([11,12] )[12,13] {[14,15] name[16,21] ;[21,22] name[23,28] name[29,30] ;[30,31] name[32,37] *[37,38] name[39,40] ;[40,41] name[42,43] =[44,45] name[46,51] name[52,53] ;[53,54] ([55,56] name[56,61] name[62,63] )[63,64] +/-[65,66] num[67,68] ;[68,69] ([70,71] name[71,76] name[77,78] )[78,79] .[79,80] name[80,81] ;[81,82] ([83,84] name[84,89] name[90,91] )[91,92] ([92,93] )[93,94] ;[94,95] ([96,97] name[97,102] name[103,104] )[104,105] ?[106,107] name[108,109] :[110,111] name[112,113] ;[113,114] +/-[115,116] ([116,117] name[117,122] name[123,124] )[124,125] ;[125,126] name[127,132] ([133,134] name[134,135] ,[135,136] name[137,138] )[138,139] ;[139,140] name[141,146] name[147,152] name[153,154] ;[154,155] name[156,157] =[158,159] name[160,165] ;[165,166] name[167,168] ([168,169] name[169,174] name[175,176] )[176,177] ;[177,178] `[179,180] template[180,180] ${[180,182] name[182,187] }[187,188] template[188,188] `[188,189] ;[189,190] ([191,192] name[192,197] )[197,198] `[198,199] template[199,200] `[200,201] ;[201,202] }[203,204] end=204
```

## parses: tree

```
Program[0,204] sourceType="module"
  body: FunctionDeclaration[0,204] generator
    id: Identifier[10,11] name="g"
    body: BlockStatement[14,204]
      body[0]: ExpressionStatement[16,22]
        expression: YieldExpression[16,21]
      body[1]: ExpressionStatement[23,31]
        expression: YieldExpression[23,30]
          argument: Identifier[29,30] name="a"
      body[2]: ExpressionStatement[32,41]
        expression: YieldExpression[32,40] delegate
          argument: Identifier[39,40] name="b"
      body[3]: ExpressionStatement[42,54]
        expression: AssignmentExpression[42,53] operator="="
          left: Identifier[42,43] name="x"
          right: YieldExpression[46,53]
            argument: Identifier[52,53] name="c"
      body[4]: ExpressionStatement[55,69]
        expression: BinaryExpression[55,68] operator="+"
          left: YieldExpression[56,63]
            argument: Identifier[62,63] name="d"
          right: Literal[67,68] value=1 raw="1"
      body[5]: ExpressionStatement[70,82]
        expression: MemberExpression[70,81]
          object: YieldExpression[71,78]
            argument: Identifier[77,78] name="a"
          property: Identifier[80,81] name="b"
      body[6]: ExpressionStatement[83,95]
        expression: CallExpression[83,94]
          callee: YieldExpression[84,91]
            argument: Identifier[90,91] name="a"
      body[7]: ExpressionStatement[96,114]
        expression: ConditionalExpression[96,113]
          test: YieldExpression[97,104]
            argument: Identifier[103,104] name="a"
          consequent: Identifier[108,109] name="b"
          alternate: Identifier[112,113] name="c"
      body[8]: ExpressionStatement[115,126]
        expression: UnaryExpression[115,125] prefix operator="-"
          argument: YieldExpression[117,124]
            argument: Identifier[123,124] name="a"
      body[9]: ExpressionStatement[127,140]
        expression: YieldExpression[127,139]
          argument: SequenceExpression[134,138]
            expressions[0]: Identifier[134,135] name="a"
            expressions[1]: Identifier[137,138] name="b"
      body[10]: ExpressionStatement[141,155]
        expression: YieldExpression[141,154]
          argument: YieldExpression[147,154]
            argument: Identifier[153,154] name="a"
      body[11]: ExpressionStatement[156,166]
        expression: AssignmentExpression[156,165] operator="="
          left: Identifier[156,157] name="a"
          right: YieldExpression[160,165]
      body[12]: ExpressionStatement[167,178]
        expression: CallExpression[167,177]
          callee: Identifier[167,168] name="f"
          arguments: YieldExpression[169,176]
            argument: Identifier[175,176] name="a"
      body[13]: ExpressionStatement[179,190]
        expression: TemplateLiteral[179,189]
          quasis[0]: TemplateElement[180,180] value={"raw":"","cooked":""}
          quasis[1]: TemplateElement[188,188] value={"raw":"","cooked":""} tail
          expressions: YieldExpression[182,187]
      body[14]: ExpressionStatement[191,202]
        expression: TaggedTemplateExpression[191,201]
          tag: YieldExpression[192,197]
          quasi: TemplateLiteral[198,201]
            quasis: TemplateElement[199,200] value={"raw":"x","cooked":"x"} tail
```

## prints {"mode":"beautify"}: code

```
function* g() {
  yield;
  yield a;
  yield* b;
  x = yield c;
  (yield d) + 1;
  (yield a).b;
  (yield a)();
  (yield a) ? b : c;
  -(yield a);
  yield (a, b);
  yield yield a;
  a = yield;
  f(yield a);
  `${yield}`;
  (yield)`x`;
}
```

## prints {"mode":"minify"}: code

```
function*g(){yield;yield a;yield*b;x=yield c;(yield d)+1;(yield a).b;(yield a)();(yield a)?b:c;-(yield a);yield(a,b);yield yield a;a=yield;f(yield a);`${yield}`;(yield)`x`}
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
function*g(){yield,yield a,yield*b,x=yield c,(yield d)+1,(yield a).b,(yield a)(),(yield a)?b:c,-(yield a),a,yield b,yield yield a,a=yield,f(yield a),`${yield}`,(yield)`x`}
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
function*g(){yield,yield a,yield*b,x=yield c,(yield d)+1,(yield a).b,(yield a)(),(yield a)?b:c,-(yield a),a,yield b,yield yield a,a=yield,f(yield a),`${yield}`,(yield)`x`}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
function*g(){yield,yield a,yield*b,x=yield c,(yield d)+1,(yield a).b,(yield a)(),(yield a)?b:c,-(yield a),a,yield b,yield yield a,a=yield,f(yield a),`${yield}`,(yield)`x`}
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
function*g(){yield,yield a,yield*b,x=yield c,(yield d)+1,(yield a).b,(yield a)(),(yield a)?b:c,-(yield a),a,yield b,yield yield a,a=yield,f(yield a),`${yield}`,(yield)`x`}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
function*g(){yield,yield a,yield*b,x=yield c,(yield d)+1,(yield a).b,(yield a)(),(yield a)?b:c,-(yield a),a,yield b,yield yield a,a=yield,f(yield a),`${yield}`,(yield)`x`}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
function*g(){yield,yield a,yield*b,x=yield c,(yield d)+1,(yield a).b,(yield a)(),(yield a)?b:c,-(yield a),a,yield b,yield yield a,a=yield,f(yield a),`${yield}`,(yield)`x`}
```

## prints {"mode":"copy"}: code

```
function* g() { yield; yield a; yield* b; x = yield c; (yield d) + 1; (yield a).b; (yield a)(); (yield a) ? b : c; -(yield a); yield (a, b); yield yield a; a = yield; f(yield a); `${yield}`; (yield)`x`; }
```
