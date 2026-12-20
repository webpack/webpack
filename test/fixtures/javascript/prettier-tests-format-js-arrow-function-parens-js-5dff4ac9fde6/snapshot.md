## tokenizes: tokens

```
name[0,7] .[7,8] name[8,12] ([12,13] ([16,17] name[17,23] )[23,24] =>[25,27] name[28,34] ,[34,35] ([38,39] name[39,42] )[42,43] =>[44,46] name[47,50] )[51,52] name[54,61] .[61,62] name[62,66] ([66,67] ([70,71] name[71,77] )[77,78] =>[79,81] {[82,83] name[84,85] ([85,86] )[86,87] ;[87,88] return[89,95] name[96,102] }[103,104] ,[104,105] ([108,109] name[109,112] )[112,113] =>[114,116] {[117,118] name[119,120] ([120,121] )[121,122] ;[122,123] return[124,130] name[131,134] }[135,136] )[137,138] name[140,143] ([143,144] name[144,145] =>[146,148] name[149,150] )[150,151] name[152,155] ([155,156] name[156,157] =>[158,160] {[161,162] return[163,169] name[170,171] }[172,173] )[173,174] name[175,178] ([178,179] name[179,180] ,[180,181] name[182,183] =>[184,186] name[187,188] )[188,189] name[190,193] ([193,194] name[194,195] ,[195,196] name[197,198] =>[199,201] name[202,203] ,[203,204] name[205,206] )[206,207] name[208,211] ([211,212] name[212,213] =>[214,216] name[217,218] ,[218,219] name[220,221] )[221,222] name[224,227] ([227,228] name[228,229] =>[230,232] ([233,234] num[234,235] ,[235,236] num[237,238] )[238,239] )[239,240] ;[240,241] name[242,245] ([245,246] name[246,247] =>[248,250] name[251,252] =>[253,255] ([256,257] num[257,258] ,[258,259] num[260,261] )[261,262] )[262,263] ;[263,264] ([266,267] )[267,268] =>[269,271] ([272,273] {[273,274] }[274,275] ?[276,277] num[278,279] :[280,281] num[282,283] )[283,284] ;[284,285] ([286,287] )[287,288] =>[289,291] ([292,293] )[293,294] =>[295,297] ([298,299] {[299,300] }[300,301] ?[302,303] num[304,305] :[306,307] num[308,309] )[309,310] ;[310,311] end=312
```

## parses: tree

```
Program[0,312] sourceType="module"
  body[0]: ExpressionStatement[0,52]
    expression: CallExpression[0,52]
      callee: MemberExpression[0,12]
        object: Identifier[0,7] name="promise"
        property: Identifier[8,12] name="then"
      arguments[0]: ArrowFunctionExpression[16,34] expression
        params: Identifier[17,23] name="result"
        body: Identifier[28,34] name="result"
      arguments[1]: ArrowFunctionExpression[38,50] expression
        params: Identifier[39,42] name="err"
        body: Identifier[47,50] name="err"
  body[1]: ExpressionStatement[54,138]
    expression: CallExpression[54,138]
      callee: MemberExpression[54,66]
        object: Identifier[54,61] name="promise"
        property: Identifier[62,66] name="then"
      arguments[0]: ArrowFunctionExpression[70,104]
        params: Identifier[71,77] name="result"
        body: BlockStatement[82,104]
          body[0]: ExpressionStatement[84,88]
            expression: CallExpression[84,87]
              callee: Identifier[84,85] name="f"
          body[1]: ReturnStatement[89,102]
            argument: Identifier[96,102] name="result"
      arguments[1]: ArrowFunctionExpression[108,136]
        params: Identifier[109,112] name="err"
        body: BlockStatement[117,136]
          body[0]: ExpressionStatement[119,123]
            expression: CallExpression[119,122]
              callee: Identifier[119,120] name="f"
          body[1]: ReturnStatement[124,134]
            argument: Identifier[131,134] name="err"
  body[2]: ExpressionStatement[140,151]
    expression: CallExpression[140,151]
      callee: Identifier[140,143] name="foo"
      arguments: ArrowFunctionExpression[144,150] expression
        params: Identifier[144,145] name="a"
        body: Identifier[149,150] name="b"
  body[3]: ExpressionStatement[152,174]
    expression: CallExpression[152,174]
      callee: Identifier[152,155] name="foo"
      arguments: ArrowFunctionExpression[156,173]
        params: Identifier[156,157] name="a"
        body: BlockStatement[161,173]
          body: ReturnStatement[163,171]
            argument: Identifier[170,171] name="b"
  body[4]: ExpressionStatement[175,189]
    expression: CallExpression[175,189]
      callee: Identifier[175,178] name="foo"
      arguments[0]: Identifier[179,180] name="c"
      arguments[1]: ArrowFunctionExpression[182,188] expression
        params: Identifier[182,183] name="a"
        body: Identifier[187,188] name="b"
  body[5]: ExpressionStatement[190,207]
    expression: CallExpression[190,207]
      callee: Identifier[190,193] name="foo"
      arguments[0]: Identifier[194,195] name="c"
      arguments[1]: ArrowFunctionExpression[197,203] expression
        params: Identifier[197,198] name="a"
        body: Identifier[202,203] name="b"
      arguments[2]: Identifier[205,206] name="d"
  body[6]: ExpressionStatement[208,222]
    expression: CallExpression[208,222]
      callee: Identifier[208,211] name="foo"
      arguments[0]: ArrowFunctionExpression[212,218] expression
        params: Identifier[212,213] name="a"
        body: Identifier[217,218] name="b"
      arguments[1]: Identifier[220,221] name="d"
  body[7]: ExpressionStatement[224,241]
    expression: CallExpression[224,240]
      callee: Identifier[224,227] name="foo"
      arguments: ArrowFunctionExpression[228,239] expression
        params: Identifier[228,229] name="a"
        body: SequenceExpression[234,238]
          expressions[0]: Literal[234,235] value=0 raw="0"
          expressions[1]: Literal[237,238] value=1 raw="1"
  body[8]: ExpressionStatement[242,264]
    expression: CallExpression[242,263]
      callee: Identifier[242,245] name="foo"
      arguments: ArrowFunctionExpression[246,262] expression
        params: Identifier[246,247] name="a"
        body: ArrowFunctionExpression[251,262] expression
          params: Identifier[251,252] name="b"
          body: SequenceExpression[257,261]
            expressions[0]: Literal[257,258] value=0 raw="0"
            expressions[1]: Literal[260,261] value=1 raw="1"
  body[9]: ExpressionStatement[266,285]
    expression: ArrowFunctionExpression[266,284] expression
      body: ConditionalExpression[273,283]
        test: ObjectExpression[273,275]
        consequent: Literal[278,279] value=1 raw="1"
        alternate: Literal[282,283] value=2 raw="2"
  body[10]: ExpressionStatement[286,311]
    expression: ArrowFunctionExpression[286,310] expression
      body: ArrowFunctionExpression[292,310] expression
        body: ConditionalExpression[299,309]
          test: ObjectExpression[299,301]
          consequent: Literal[304,305] value=1 raw="1"
          alternate: Literal[308,309] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
promise.then((result) => result, (err) => err);

promise.then(
  (result) => {
    f();
    return result;
  },
  (err) => {
    f();
    return err;
  }
);

foo((a) => b);
foo((a) => b);
foo(c, (a) => b);
foo(c, (a) => b, d);
foo((a) => b, d);

foo((a) => (0, 1));
foo((a) => (b) => (0, 1));

() => ({} ? 1 : 2);
() => () => ({} ? 1 : 2);
```

## prints {"mode":"minify"}: code

```
promise.then(result=>result,err=>err);promise.then(result=>{f();return result},err=>{f();return err});foo(a=>b);foo(a=>b);foo(c,a=>b);foo(c,a=>b,d);foo(a=>b,d);foo(a=>(0,1));foo(a=>b=>(0,1));()=>({}?1:2);()=>()=>({}?1:2);
```

## prints {"mode":"copy"}: code

```
promise.then(
  (result) => result,
  (err) => err
)

promise.then(
  (result) => { f(); return result },
  (err) => { f(); return err }
)

foo(a => b)
foo(a => { return b })
foo(c, a => b)
foo(c, a => b, d)
foo(a => b, d)

foo(a => (0, 1));
foo(a => b => (0, 1));

() => ({} ? 1 : 2);
() => () => ({} ? 1 : 2);

```
