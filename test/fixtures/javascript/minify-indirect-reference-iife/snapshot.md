## tokenizes: tokens

```
([9,10] function[10,18] ([19,20] name[20,23] )[23,24] {[25,26] ([39,40] num[40,41] ,[41,42] name[43,46] )[46,47] ([47,48] )[48,49] ;[49,50] ([63,64] num[64,65] ,[65,66] name[67,70] .[70,71] name[71,74] )[74,75] ([75,76] )[76,77] ;[77,78] ([91,92] num[92,93] ,[93,94] name[95,99] )[99,100] ([100,101] string[101,120|102,119]="console.log(foo);" )[120,121] ;[121,122] }[131,132] ([132,133] )[133,134] )[134,135] ;[135,136] ([145,146] function[146,154] ([155,156] name[156,159] )[159,160] {[161,162] var[175,178] name[179,183] =[184,185] name[186,193] ;[193,194] ([207,208] num[208,209] ,[209,210] name[211,214] )[214,215] ([215,216] )[216,217] ;[217,218] ([231,232] num[232,233] ,[233,234] name[235,238] .[238,239] name[239,242] )[242,243] ([243,244] )[244,245] ;[245,246] ([259,260] num[260,261] ,[261,262] name[263,267] )[267,268] ([268,269] string[269,288|270,287]="console.log(foo);" )[288,289] ;[289,290] }[299,300] ([300,301] )[301,302] )[302,303] ;[303,304] end=309
```

## parses: tree

```
Program[0,309] sourceType="script"
  body[0]: ExpressionStatement[9,136]
    expression: CallExpression[10,134]
      callee: FunctionExpression[10,132]
        params: Identifier[20,23] name="foo"
        body: BlockStatement[25,132]
          body[0]: ExpressionStatement[39,50]
            expression: CallExpression[39,49]
              callee: SequenceExpression[40,46]
                expressions[0]: Literal[40,41] value=0 raw="0"
                expressions[1]: Identifier[43,46] name="foo"
          body[1]: ExpressionStatement[63,78]
            expression: CallExpression[63,77]
              callee: SequenceExpression[64,74]
                expressions[0]: Literal[64,65] value=0 raw="0"
                expressions[1]: MemberExpression[67,74]
                  object: Identifier[67,70] name="foo"
                  property: Identifier[71,74] name="bar"
          body[2]: ExpressionStatement[91,122]
            expression: CallExpression[91,121]
              callee: SequenceExpression[92,99]
                expressions[0]: Literal[92,93] value=0 raw="0"
                expressions[1]: Identifier[95,99] name="eval"
              arguments: Literal[101,120] value="console.log(foo);" raw="'console.log(foo);'"
  body[1]: ExpressionStatement[145,304]
    expression: CallExpression[146,302]
      callee: FunctionExpression[146,300]
        params: Identifier[156,159] name="foo"
        body: BlockStatement[161,300]
          body[0]: VariableDeclaration[175,194] kind="var"
            declarations: VariableDeclarator[179,193]
              id: Identifier[179,183] name="eval"
              init: Identifier[186,193] name="console"
          body[1]: ExpressionStatement[207,218]
            expression: CallExpression[207,217]
              callee: SequenceExpression[208,214]
                expressions[0]: Literal[208,209] value=0 raw="0"
                expressions[1]: Identifier[211,214] name="foo"
          body[2]: ExpressionStatement[231,246]
            expression: CallExpression[231,245]
              callee: SequenceExpression[232,242]
                expressions[0]: Literal[232,233] value=0 raw="0"
                expressions[1]: MemberExpression[235,242]
                  object: Identifier[235,238] name="foo"
                  property: Identifier[239,242] name="bar"
          body[3]: ExpressionStatement[259,290]
            expression: CallExpression[259,289]
              callee: SequenceExpression[260,267]
                expressions[0]: Literal[260,261] value=0 raw="0"
                expressions[1]: Identifier[263,267] name="eval"
              arguments: Literal[269,288] value="console.log(foo);" raw="'console.log(foo);'"
```

## prints {"mode":"beautify"}: code

```
throws: Binding eval in strict mode (8:16)
```

## prints {"compress":{"defaults":false,"side_effects":true},"mangle":false,"mode":"minify"}: code

```
(function(foo){(0,foo)();(0,foo.bar)();(0,eval)("console.log(foo);")})();(function(foo){var eval=console;(0,foo)();(0,foo.bar)();(0,eval)("console.log(foo);")})();
```
