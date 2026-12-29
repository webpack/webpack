## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] name[11,12] ,[12,13] name[14,15] )[15,16] {[17,18] var[20,23] name[24,25] =[26,27] name[28,37] [[37,38] num[38,39] ][39,40] ;[40,41] var[43,46] name[47,48] =[49,50] name[51,60] [[60,61] num[61,62] ][62,63] ;[63,64] var[66,69] name[70,71] =[72,73] string[74,79|75,78]="foo" ;[79,80] name[82,83] ++/--[83,85] ;[85,86] name[88,97] [[97,98] num[98,99] ][99,100] =[101,102] string[103,108|104,107]="moo" ;[108,109] name[111,120] [[120,121] num[121,122] ][122,123] _=[124,126] num[127,128] ;[128,129] name[131,138] .[138,139] name[139,142] ([142,143] name[143,144] ,[144,145] name[146,147] ,[147,148] name[149,150] ,[150,151] name[152,153] ,[153,154] name[155,164] [[164,165] num[165,166] ][166,167] ,[167,168] name[169,178] [[178,179] num[179,180] ][180,181] )[181,182] ;[182,183] }[184,185] )[185,186] ([186,187] string[187,192|188,191]="bar" ,[192,193] num[194,196] )[196,197] ;[197,198] end=199
```

## parses: tree

```
Program[0,199] sourceType="module"
  body: ExpressionStatement[0,198]
    expression: CallExpression[0,197]
      callee: FunctionExpression[1,185]
        params[0]: Identifier[11,12] name="a"
        params[1]: Identifier[14,15] name="b"
        body: BlockStatement[17,185]
          body[0]: VariableDeclaration[20,41] kind="var"
            declarations: VariableDeclarator[24,40]
              id: Identifier[24,25] name="c"
              init: MemberExpression[28,40] computed
                object: Identifier[28,37] name="arguments"
                property: Literal[38,39] value=0 raw="0"
          body[1]: VariableDeclaration[43,64] kind="var"
            declarations: VariableDeclarator[47,63]
              id: Identifier[47,48] name="d"
              init: MemberExpression[51,63] computed
                object: Identifier[51,60] name="arguments"
                property: Literal[61,62] value=1 raw="1"
          body[2]: VariableDeclaration[66,80] kind="var"
            declarations: VariableDeclarator[70,79]
              id: Identifier[70,71] name="a"
              init: Literal[74,79] value="foo" raw="\"foo\""
          body[3]: ExpressionStatement[82,86]
            expression: UpdateExpression[82,85] operator="++"
              argument: Identifier[82,83] name="b"
          body[4]: ExpressionStatement[88,109]
            expression: AssignmentExpression[88,108] operator="="
              left: MemberExpression[88,100] computed
                object: Identifier[88,97] name="arguments"
                property: Literal[98,99] value=0 raw="0"
              right: Literal[103,108] value="moo" raw="\"moo\""
          body[5]: ExpressionStatement[111,129]
            expression: AssignmentExpression[111,128] operator="*="
              left: MemberExpression[111,123] computed
                object: Identifier[111,120] name="arguments"
                property: Literal[121,122] value=1 raw="1"
              right: Literal[127,128] value=2 raw="2"
          body[6]: ExpressionStatement[131,183]
            expression: CallExpression[131,182]
              callee: MemberExpression[131,142]
                object: Identifier[131,138] name="console"
                property: Identifier[139,142] name="log"
              arguments[0]: Identifier[143,144] name="a"
              arguments[1]: Identifier[146,147] name="b"
              arguments[2]: Identifier[149,150] name="c"
              arguments[3]: Identifier[152,153] name="d"
              arguments[4]: MemberExpression[155,167] computed
                object: Identifier[155,164] name="arguments"
                property: Literal[165,166] value=0 raw="0"
              arguments[5]: MemberExpression[169,181] computed
                object: Identifier[169,178] name="arguments"
                property: Literal[179,180] value=1 raw="1"
      arguments[0]: Literal[187,192] value="bar" raw="\"bar\""
      arguments[1]: Literal[194,196] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
(
  function (a, b) {
    var c = arguments[0];
    var d = arguments[1];
    var a = "foo";
    b++;
    arguments[0] = "moo";
    arguments[1] *= 2;
    console.log(a, b, c, d, arguments[0], arguments[1]);
  }
)("bar", 42);
```

## prints {"mode":"minify"}: code

```
(function(a,b){var c=arguments[0];var d=arguments[1];var a="foo";b++;arguments[0]="moo";arguments[1]*=2;console.log(a,b,c,d,arguments[0],arguments[1])})("bar",42);
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"ecma":2020}: code

```
!function(a,r){var n=arguments[0],o=arguments[1];a=`foo`,r++,arguments[0]=`moo`,arguments[1]*=2,console.log(a,r,n,o,arguments[0],arguments[1])}(`bar`,42);
```

## prints {"mode":"copy"}: code

```
(function (a, b) {
	var c = arguments[0];
	var d = arguments[1];
	var a = "foo";
	b++;
	arguments[0] = "moo";
	arguments[1] *= 2;
	console.log(a, b, c, d, arguments[0], arguments[1]);
})("bar", 42);

```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"module":true,"ecma":2020}: code

```
!function(a,r){var n=arguments[0],o=arguments[1],a=`foo`;r++,arguments[0]=`moo`,arguments[1]*=2,console.log(a,r,n,o,arguments[0],arguments[1])}(`bar`,42);
```
