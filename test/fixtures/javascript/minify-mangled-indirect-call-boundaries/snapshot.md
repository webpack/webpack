## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] name[11,14] )[14,15] {[16,17] ([30,31] num[31,32] ,[32,33] name[34,37] )[37,38] ([38,39] )[39,40] ;[40,41] ([54,55] num[55,56] ,[56,57] name[58,61] .[61,62] name[62,65] )[65,66] ([66,67] )[67,68] ;[68,69] ([82,83] num[83,84] ,[84,85] name[86,90] )[90,91] ([91,92] string[92,111|93,110]="console.log(foo);" )[111,112] ;[112,113] }[122,123] ([123,124] )[124,125] )[125,126] ;[126,127] ([136,137] function[137,145] ([146,147] name[147,150] )[150,151] {[152,153] var[166,169] name[170,174] =[175,176] name[177,184] ;[184,185] ([198,199] num[199,200] ,[200,201] name[202,205] )[205,206] ([206,207] )[207,208] ;[208,209] ([222,223] num[223,224] ,[224,225] name[226,229] .[229,230] name[230,233] )[233,234] ([234,235] )[235,236] ;[236,237] ([250,251] num[251,252] ,[252,253] name[254,258] )[258,259] ([259,260] string[260,279|261,278]="console.log(foo);" )[279,280] ;[280,281] }[290,291] ([291,292] )[292,293] )[293,294] ;[294,295] end=296
```

## parses: tree

```
Program[0,296] sourceType="script"
  body[0]: ExpressionStatement[0,127]
    expression: CallExpression[1,125]
      callee: FunctionExpression[1,123]
        params: Identifier[11,14] name="foo"
        body: BlockStatement[16,123]
          body[0]: ExpressionStatement[30,41]
            expression: CallExpression[30,40]
              callee: SequenceExpression[31,37]
                expressions[0]: Literal[31,32] value=0 raw="0"
                expressions[1]: Identifier[34,37] name="foo"
          body[1]: ExpressionStatement[54,69]
            expression: CallExpression[54,68]
              callee: SequenceExpression[55,65]
                expressions[0]: Literal[55,56] value=0 raw="0"
                expressions[1]: MemberExpression[58,65]
                  object: Identifier[58,61] name="foo"
                  property: Identifier[62,65] name="bar"
          body[2]: ExpressionStatement[82,113]
            expression: CallExpression[82,112]
              callee: SequenceExpression[83,90]
                expressions[0]: Literal[83,84] value=0 raw="0"
                expressions[1]: Identifier[86,90] name="eval"
              arguments: Literal[92,111] value="console.log(foo);" raw="'console.log(foo);'"
  body[1]: ExpressionStatement[136,295]
    expression: CallExpression[137,293]
      callee: FunctionExpression[137,291]
        params: Identifier[147,150] name="foo"
        body: BlockStatement[152,291]
          body[0]: VariableDeclaration[166,185] kind="var"
            declarations: VariableDeclarator[170,184]
              id: Identifier[170,174] name="eval"
              init: Identifier[177,184] name="console"
          body[1]: ExpressionStatement[198,209]
            expression: CallExpression[198,208]
              callee: SequenceExpression[199,205]
                expressions[0]: Literal[199,200] value=0 raw="0"
                expressions[1]: Identifier[202,205] name="foo"
          body[2]: ExpressionStatement[222,237]
            expression: CallExpression[222,236]
              callee: SequenceExpression[223,233]
                expressions[0]: Literal[223,224] value=0 raw="0"
                expressions[1]: MemberExpression[226,233]
                  object: Identifier[226,229] name="foo"
                  property: Identifier[230,233] name="bar"
          body[3]: ExpressionStatement[250,281]
            expression: CallExpression[250,280]
              callee: SequenceExpression[251,258]
                expressions[0]: Literal[251,252] value=0 raw="0"
                expressions[1]: Identifier[254,258] name="eval"
              arguments: Literal[260,279] value="console.log(foo);" raw="'console.log(foo);'"
```

## prints {"mode":"beautify"}: code

```
throws: Binding eval in strict mode (7:16)
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"ecma":2020,"mode":"minify"}: code

```
!function(o){o(),(0,o.bar)(),(0,eval)(`console.log(foo);`)}(),function(o){var l=console;o(),(0,o.bar)(),(0,l)(`console.log(foo);`)}();
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":false,"ecma":2020,"mode":"minify"}: code

```
(function(foo){(0,foo)(),(0,foo.bar)(),(0,eval)(`console.log(foo);`)})();(function(foo){var eval=console;(0,foo)(),(0,foo.bar)(),(0,eval)(`console.log(foo);`)})();
```
