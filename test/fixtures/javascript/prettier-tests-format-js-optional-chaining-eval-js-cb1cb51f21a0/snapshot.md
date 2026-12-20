## tokenizes: tokens

```
comment[0,44|2,44|0,2]// name[46,49] name[50,53] ;[53,54] comment[56,81|58,79|56,58]/* name[82,86] ?.[86,88] ([88,89] name[89,92] )[92,93] ;[93,94] ([96,97] name[97,101] )[101,102] ?.[102,104] ([104,105] name[105,108] )[108,109] ;[109,110] name[112,116] ?.[116,118] ([118,119] )[119,120] ([120,121] )[121,122] ;[122,123] name[125,129] ?.[129,131] ([131,132] )[132,133] .[133,134] name[134,137] ;[137,138] comment[140,163|142,161|140,142]/* name[165,169] ([169,170] )[170,171] ?.[171,173] ([173,174] )[174,175] ;[175,176] name[178,182] ([182,183] )[183,184] ?.[184,186] name[186,189] ;[189,190] comment[192,218|194,216|192,194]/* name[220,223] .[223,224] name[224,228] ?.[228,230] ([230,231] name[231,234] )[234,235] ;[235,236] name[238,242] .[242,243] name[243,246] ?.[246,248] ([248,249] name[249,252] )[252,253] ;[253,254] end=255
```

## parses: tree

```
Program[0,255] sourceType="module"
  body[0]: VariableDeclaration[46,54] kind="let"
    declarations: VariableDeclarator[50,53]
      id: Identifier[50,53] name="foo"
  body[1]: ExpressionStatement[82,94]
    expression: ChainExpression[82,93]
      expression: CallExpression[82,93] optional
        callee: Identifier[82,86] name="eval"
        arguments: Identifier[89,92] name="foo"
  body[2]: ExpressionStatement[96,110]
    expression: ChainExpression[96,109]
      expression: CallExpression[96,109] optional
        callee: Identifier[97,101] name="eval"
        arguments: Identifier[105,108] name="foo"
  body[3]: ExpressionStatement[112,123]
    expression: ChainExpression[112,122]
      expression: CallExpression[112,122]
        callee: CallExpression[112,120] optional
          callee: Identifier[112,116] name="eval"
  body[4]: ExpressionStatement[125,138]
    expression: ChainExpression[125,137]
      expression: MemberExpression[125,137]
        object: CallExpression[125,133] optional
          callee: Identifier[125,129] name="eval"
        property: Identifier[134,137] name="foo"
  body[5]: ExpressionStatement[165,176]
    expression: ChainExpression[165,175]
      expression: CallExpression[165,175] optional
        callee: CallExpression[165,171]
          callee: Identifier[165,169] name="eval"
  body[6]: ExpressionStatement[178,190]
    expression: ChainExpression[178,189]
      expression: MemberExpression[178,189] optional
        object: CallExpression[178,184]
          callee: Identifier[178,182] name="eval"
        property: Identifier[186,189] name="foo"
  body[7]: ExpressionStatement[220,236]
    expression: ChainExpression[220,235]
      expression: CallExpression[220,235] optional
        callee: MemberExpression[220,228]
          object: Identifier[220,223] name="foo"
          property: Identifier[224,228] name="eval"
        arguments: Identifier[231,234] name="foo"
  body[8]: ExpressionStatement[238,254]
    expression: ChainExpression[238,253]
      expression: CallExpression[238,253] optional
        callee: MemberExpression[238,246]
          object: Identifier[238,242] name="eval"
          property: Identifier[243,246] name="foo"
        arguments: Identifier[249,252] name="foo"
```

## prints {"mode":"beautify"}: code

```
let foo;
eval?.(foo);

eval?.(foo);

eval?.()();

eval?.().foo;
eval()?.();

eval()?.foo;
foo.eval?.(foo);

eval.foo?.(foo);
```

## prints {"mode":"minify"}: code

```
let foo;eval?.(foo);eval?.(foo);eval?.()();eval?.().foo;eval()?.();eval()?.foo;foo.eval?.(foo);eval.foo?.(foo);
```

## prints {"mode":"copy"}: code

```
// https://github.com/babel/babel/pull/11850

let foo;

/* indirect eval calls */
eval?.(foo);

(eval)?.(foo);

eval?.()();

eval?.().foo;

/* direct eval calls */

eval()?.();

eval()?.foo;

/* plain function calls */

foo.eval?.(foo);

eval.foo?.(foo);

```
